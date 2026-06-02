import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User.js";
import { sendNotification } from "../config/sendNotification.js";
import { sendOTPMail } from "../utils/mailer.js";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const googleOauthClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_CALLBACK_URL
);

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

const sendAuthResponse = (res, user) => {
  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    mobile: user.mobile || "",
    role: user.role,
    profilePic: user.profilePic || "",
    token: generateToken(user._id),
  });
};

const setTokenCookie = (res, key, value) => {
  res.cookie(key, value, {
    httpOnly: false,
    sameSite: "lax",
    secure: false,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  });
};

const upsertGoogleUser = async (payload) => {
  if (!payload?.email || !payload?.sub) {
    throw new Error("Invalid Google token payload");
  }

  if (!payload.email_verified) {
    throw new Error("Google email is not verified");
  }

  const normalizedEmail = payload.email.toLowerCase().trim();
  let user = await User.findOne({
    $or: [{ email: normalizedEmail }, { googleId: payload.sub }],
  });

  if (user && user.role === "admin") {
    throw new Error("Admin login allowed only from admin login page");
  }

  if (!user) {
    user = await User.create({
      name: payload.name || normalizedEmail.split("@")[0],
      email: normalizedEmail,
      role: "user",
      authProvider: "google",
      googleId: payload.sub,
    });

    await sendNotification({
      title: "New User Registered (via Google)",
      message: `${user.name} (${user.email}) just joined via Google.`,
      type: "user",
      targetRole: "admin",
      meta: { userId: user._id, email: user.email },
    });
  } else {
    let updated = false;

    if (!user.googleId) {
      user.googleId = payload.sub;
      updated = true;
    }
    if (user.authProvider !== "google") {
      user.authProvider = "google";
      updated = true;
    }
    if (!user.name && payload.name) {
      user.name = payload.name;
      updated = true;
    }

    if (updated) {
      await user.save();
    }
  }

  return user;
};

const registerUser = async (req, res) => {
  const { name, email, password, mobile } = req.body;

  try {
    if (!name || !email || !password || !mobile) {
      return res.status(400).json({ message: "Name, email, password and mobile are required" });
    }

    const userExists = await User.findOne({ email: email.toLowerCase().trim() });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      mobile: mobile.trim(),
      role: "user",
      authProvider: "local",
    });

    await sendNotification({
      title: "New User Registered",
      message: `${user.name} (${user.email}) just created an account.`,
      type: "user",
      targetRole: "admin",
      meta: { userId: user._id, email: user.email },
    });

    sendAuthResponse(res.status(201), user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email: email?.toLowerCase().trim() });

    if (!user || user.role !== "user") {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (!(await user.matchPassword(password || ""))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    sendAuthResponse(res, user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await User.findOne({ email: email?.toLowerCase().trim() });

    if (!admin || admin.role !== "admin") {
      return res.status(401).json({ message: "Admin credentials invalid" });
    }

    if (!(await admin.matchPassword(password || ""))) {
      return res.status(401).json({ message: "Admin credentials invalid" });
    }

    sendAuthResponse(res, admin);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const googleAuth = async (req, res) => {
  const { credential } = req.body;

  try {
    if (!process.env.GOOGLE_CLIENT_ID) {
      return res.status(500).json({ message: "Google auth is not configured on server" });
    }

    if (!credential) {
      return res.status(400).json({ message: "Google credential token is required" });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const user = await upsertGoogleUser(payload);

    sendAuthResponse(res, user);
  } catch (error) {
    res.status(401).json({ message: error.message || "Google authentication failed" });
  }
};

const startGoogleAuth = async (req, res) => {
  try {
    if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET || !process.env.GOOGLE_CALLBACK_URL) {
      return res.status(500).json({ message: "Google OAuth is not configured on server" });
    }

    const authUrl = googleOauthClient.generateAuthUrl({
      access_type: "online",
      prompt: "select_account",
      scope: ["openid", "email", "profile"],
    });

    res.redirect(authUrl);
  } catch (error) {
    res.status(500).json({ message: error.message || "Unable to start Google auth" });
  }
};

const googleCallback = async (req, res) => {
  const frontendUrl = process.env.CLIENT_URL || "http://localhost:5173";

  try {
    const { code } = req.query;

    if (!code) {
      return res.redirect(`${frontendUrl}/login?google=error`);
    }

    const { tokens } = await googleOauthClient.getToken(code);
    if (!tokens?.id_token) {
      return res.redirect(`${frontendUrl}/login?google=error`);
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: tokens.id_token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const user = await upsertGoogleUser(payload);
    const appToken = generateToken(user._id);

    setTokenCookie(res, "usertoken", appToken);
    res.clearCookie("auth_token", { path: "/" });
    res.redirect(`${frontendUrl}/`);
  } catch (error) {
    res.redirect(`${frontendUrl}/login?google=error`);
  }
};

const getUserProfile = async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authorized" });
  }

  res.json({
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    mobile: req.user.mobile || "",
    role: req.user.role,
    profilePic: req.user.profilePic || "",
    createdAt: req.user.createdAt,
    updatedAt: req.user.updatedAt,
  });
};

const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.name = req.body.name || user.name;
      user.mobile = req.body.mobile || user.mobile;
      if (req.body.email) {
        user.email = req.body.email.toLowerCase().trim();
      }
      if (req.body.profilePic !== undefined) {
        user.profilePic = req.body.profilePic;
      }

      const updatedUser = await user.save();

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        mobile: updatedUser.mobile,
        role: updatedUser.role,
        profilePic: updatedUser.profilePic,
        token: generateToken(updatedUser._id),
      });
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const logoutUser = async (req, res) => {
  res.json({ message: "Logged out successfully" });
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email: email?.toLowerCase().trim() });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetPasswordOTP = otp;
    user.resetPasswordExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
    await user.save();

    await sendOTPMail({ email: user.email, otp, name: user.name });

    res.json({ message: "OTP sent to your email" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const user = await User.findOne({
      email: email?.toLowerCase().trim(),
      resetPasswordOTP: otp,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    res.json({ message: "OTP verified correctly" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const resetPassword = async (req, res) => {
  const { email, otp, password } = req.body;

  try {
    const user = await User.findOne({
      email: email?.toLowerCase().trim(),
      resetPasswordOTP: otp,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    user.password = password;
    user.resetPasswordOTP = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ message: "Password reset successful" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  registerUser,
  loginUser,
  loginAdmin,
  googleAuth,
  startGoogleAuth,
  googleCallback,
  getUserProfile,
  updateUserProfile,
  logoutUser,
  forgotPassword,
  verifyOTP,
  resetPassword,
};
