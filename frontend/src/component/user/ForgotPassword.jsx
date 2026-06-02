import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { BASE_URL } from '../../constants/urls';

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: "include",
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Something went wrong');
      toast.success('OTP sent to your email!');
      setStep(2);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Invalid OTP');
      toast.success('OTP verified!');
      setStep(3);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Reset failed');
      toast.success('Password updated!');
      navigate('/login');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const stepVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="min-h-[calc(100vh-6.5rem)] flex items-center justify-center bg-[#f4f7f5] py-2 sm:py-4 px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-4xl flex flex-col md:flex-row-reverse bg-white rounded-2xl shadow-2xl overflow-hidden relative">
        {/* Right Side (Image & Brand) */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-[#e6f2ea] to-[#c8e6d2] flex-col justify-between relative overflow-hidden">
          <div className="z-10 relative p-6 pb-0 lg:p-8 lg:pb-0">
            <img src="/images/hygenix-logo.png" alt="Hygenix Logo" className="h-8 w-auto mb-4 mix-blend-multiply" />
            <h1 className="text-2xl lg:text-3xl font-bold text-[#112a18] leading-tight">Secure <br /><span className="text-[#2b5d39]">access</span></h1>
            <p className="mt-2 text-[#2b5d39]/80 text-xs lg:text-sm font-medium">Reset your password in simple steps.</p>
          </div>
          <div className="relative mt-4 flex-grow block z-10 w-full mb-0"><img src="/images/loginsignupimages/login.png" alt="Farming" className="w-full h-full object-cover" /></div>
          <div className="absolute top-1/4 -right-16 w-80 h-80 bg-green-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Left Side (Form) */}
        <div className="w-full md:w-1/2 p-5 sm:p-7 lg:p-10 flex flex-col justify-center bg-white relative">
          <div className="md:hidden flex justify-center mb-3"><img src="/images/hygenix-logo.png" alt="Hygenix Logo" className="h-10 w-auto" /></div>
          <div className="mb-4 text-left">
            <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-0.5">{step === 1 ? "Forgot Password" : step === 2 ? "Verify OTP" : "Reset"}</h2>
            <p className="text-[10px] lg:text-xs text-gray-600">{step === 1 ? "Enter email to recover code." : step === 2 ? `Code sent to ${email}` : "Create new password."}</p>
          </div>
          <div className="min-h-[180px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.form key="s1" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="space-y-3" onSubmit={handleSendOTP}>
                  <div><label className="block text-[10px] font-semibold text-gray-500 uppercase mb-0.5">Email</label><input type="email" required className="appearance-none block w-full px-4 py-2 border border-gray-300 rounded-xl text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2b5d39] transition-all text-xs" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
                  <button type="submit" disabled={loading} className="w-full py-2.5 px-4 rounded-xl shadow-md text-xs font-bold text-white bg-[#2b5d39] hover:bg-green-700 disabled:opacity-70 transition-all">{loading ? 'Sending...' : 'Send OTP'}</button>
                  <div className="text-center mt-3"><Link to="/login" className="text-xs font-semibold text-[#2b5d39]">Back to Sign in</Link></div>
                </motion.form>
              )}
              {step === 2 && (
                <motion.form key="s2" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="space-y-3" onSubmit={handleVerifyOTP}>
                  <div><label className="block text-[10px] font-semibold text-gray-500 uppercase mb-0.5 text-center">Code</label><input type="text" required maxLength={6} className="appearance-none block w-full px-4 py-2 border border-gray-300 rounded-xl text-gray-900 bg-gray-50 text-center tracking-[1em] font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2b5d39] transition-all text-xs" placeholder="000000" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} /></div>
                  <button type="submit" disabled={loading} className="w-full py-2.5 px-4 rounded-xl shadow-md text-xs font-bold text-white bg-[#2b5d39] hover:bg-green-700 disabled:opacity-70 transition-all">{loading ? 'Verifying...' : 'Verify'}</button>
                  <div className="text-center mt-3"><button type="button" onClick={() => setStep(1)} className="text-xs font-semibold text-gray-500">Different email</button></div>
                </motion.form>
              )}
              {step === 3 && (
                <motion.form key="s3" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="space-y-3" onSubmit={handleResetPassword}>
                  <div className="grid grid-cols-2 gap-3">
                    <div><label className="block text-[10px] font-semibold text-gray-500 uppercase">New</label><input type="password" required minLength={6} className="w-full px-4 py-2 border border-gray-300 rounded-xl bg-gray-50 text-xs" placeholder="New" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
                    <div><label className="block text-[10px] font-semibold text-gray-500 uppercase">Confirm</label><input type="password" required className="w-full px-4 py-2 border border-gray-300 rounded-xl bg-gray-50 text-xs" placeholder="Confirm" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} /></div>
                  </div>
                  <button type="submit" disabled={loading} className="w-full py-2.5 px-4 rounded-xl shadow-md text-xs font-bold text-white bg-[#2b5d39] hover:bg-green-700 disabled:opacity-70 transition-all">{loading ? 'Updating...' : 'Set Password'}</button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ForgotPassword;
