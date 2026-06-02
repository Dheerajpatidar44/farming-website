const USER_TOKEN_COOKIE_KEY = "usertoken";
const ADMIN_TOKEN_COOKIE_KEY = "admintoken";
const LEGACY_TOKEN_COOKIE_KEY = "auth_token";
const COOKIE_MAX_AGE_SECONDS = 7 * 24 * 60 * 60;

const getCookieValue = (key) => {
  if (typeof document === "undefined") return "";

  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${key}=`));

  return match ? match.substring(key.length + 1) : "";
};

const setCookie = (key, value) => {
  if (typeof document === "undefined") return;

  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";

  document.cookie = `${key}=${value}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
};

const clearCookie = (key) => {
  if (typeof document === "undefined") return;
  document.cookie = `${key}=; path=/; max-age=0; SameSite=Lax`;
};

const clearLegacyStorage = () => {
  if (typeof localStorage === "undefined") return;
  localStorage.removeItem("auth_user");
  localStorage.removeItem("usertoken");
  localStorage.removeItem("admintoken");
  localStorage.removeItem("auth_token");
};

const isAdminPath = () => {
  if (typeof window === "undefined") return false;
  return window.location.pathname.startsWith("/admin");
};

export const getStoredUser = () => {
  clearLegacyStorage();

  const adminToken = getCookieValue(ADMIN_TOKEN_COOKIE_KEY);
  const userToken = getCookieValue(USER_TOKEN_COOKIE_KEY);
  const onAdminPath = isAdminPath();

  if (onAdminPath && adminToken) {
    return {
      role: "admin",
      token: decodeURIComponent(adminToken),
    };
  }

  if (!onAdminPath && userToken) {
    return {
      role: "user",
      token: decodeURIComponent(userToken),
    };
  }

  if (adminToken) {
    return {
      role: "admin",
      token: decodeURIComponent(adminToken),
    };
  }

  if (userToken) {
    return {
      role: "user",
      token: decodeURIComponent(userToken),
    };
  }

  return null;
};

export const persistUser = (user) => {
  if (!user) return;

  try {
    clearLegacyStorage();
    clearCookie(LEGACY_TOKEN_COOKIE_KEY);

    if (user.token) {
      if (user.role === "admin") {
        setCookie(ADMIN_TOKEN_COOKIE_KEY, encodeURIComponent(user.token));

        // clearCookie(USER_TOKEN_COOKIE_KEY);
      } else {
        setCookie(USER_TOKEN_COOKIE_KEY, encodeURIComponent(user.token));

        // clearCookie(ADMIN_TOKEN_COOKIE_KEY);
      }
    }
  } catch {
    // no-op
  }
};

export const clearStoredUser = () => {
  clearLegacyStorage();
  clearCookie(LEGACY_TOKEN_COOKIE_KEY);

  if (isAdminPath()) {
    clearCookie(ADMIN_TOKEN_COOKIE_KEY);
  } else {
    clearCookie(USER_TOKEN_COOKIE_KEY);
  }
};
