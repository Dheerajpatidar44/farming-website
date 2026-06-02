import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { FcGoogle } from 'react-icons/fc';
import { motion } from 'framer-motion';
import { login } from '../../redux/authSlice';
import { BASE_URL } from '../../constants/urls';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Please enter email and password.');
      return;
    }
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
        credentials: "include"
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      dispatch(login(data));
      navigate('/');
    } catch (error) {
      alert(error.message || 'Unable to login');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    setGoogleLoading(true);
    window.location.href = `${BASE_URL}/api/auth/google/start`;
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
            <h1 className="text-2xl lg:text-3xl font-extrabold text-[#112a18] leading-tight">Join the <br /><span className="text-[#2b5d39]">agriculture revolution</span></h1>
            <p className="mt-2 text-[#2b5d39]/80 text-xs lg:text-sm font-medium">Advanced crop insights for modern farming.</p>
          </div>
          <div className="relative mt-4 flex-grow block z-10 w-full mb-0"><img src="/images/loginsignupimages/login.png" alt="Farming" className="w-full h-full object-cover" /></div>
          <div className="absolute top-1/4 -right-16 w-80 h-80 bg-green-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Left Side (Form) */}
        <div className="w-full md:w-1/2 p-5 sm:p-7 lg:p-10 flex flex-col justify-center bg-white relative">
          <div className="md:hidden flex justify-center mb-3"><img src="/images/hygenix-logo.png" alt="Hygenix Logo" className="h-10 w-auto" /></div>
          <div className="mb-4 text-left">
            <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-0.5">Sign in to your account</h2>
            <p className="text-[10px] lg:text-xs text-gray-600">Don't have an account? <Link to="/signup" className="font-semibold text-[#2b5d39]">Sign up</Link></p>
          </div>
          <form className="space-y-3" onSubmit={handleLogin}>
            <div><label className="block text-[10px] font-semibold text-gray-500 uppercase">Email</label><input type="email" required className="w-full px-4 py-2 border border-gray-300 rounded-xl bg-gray-50 text-xs" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            <div><label className="block text-[10px] font-semibold text-gray-500 uppercase">Password</label><input type="password" required className="w-full px-4 py-2 border border-gray-300 rounded-xl bg-gray-50 text-xs" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center"><input id="rem" type="checkbox" className="h-3 w-3 text-[#2b5d39] rounded" /><label htmlFor="rem" className="ml-1 text-[10px] text-gray-600">Remember me</label></div>
              <Link to="/forgot-password" size="sm" className="text-[10px] font-semibold text-[#2b5d39]">Forgot password?</Link>
            </div>
            <div className="pt-1"><button type="submit" disabled={loading} className="w-full py-2.5 px-4 rounded-xl shadow-md text-xs font-bold text-white bg-[#2b5d39] hover:bg-green-700 disabled:opacity-70 transition-all">{loading ? 'Please wait...' : 'Sign in'}</button></div>
          </form>
          <div className="mt-4">
            <div className="relative"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div><div className="relative flex justify-center text-[10px]"><span className="px-4 bg-white text-gray-400 font-medium">Or continue with</span></div></div>
            <div className="mt-3"><button onClick={handleGoogleLogin} disabled={googleLoading} className="w-full inline-flex justify-center items-center py-2.5 px-4 border border-gray-300 rounded-xl shadow-sm bg-white text-xs font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-70 transition-colors"><FcGoogle className="h-4 w-4 mr-2" />{googleLoading ? 'Please wait...' : 'Sign in with Google'}</button></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
export default Login;
