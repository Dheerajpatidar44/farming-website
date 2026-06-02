import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { FcGoogle } from 'react-icons/fc';
import { motion } from 'framer-motion';
import { login } from '../../redux/authSlice';
import { BASE_URL } from '../../constants/urls';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const { name, email, mobile, password, confirmPassword } = formData;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAuthSuccess = (userData) => {
    dispatch(login(userData));
    navigate('/');
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!name || !email || !mobile || !password || !confirmPassword) {
      alert('Please fill all fields');
      return;
    }
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: "include",
        body: JSON.stringify({ name, email, mobile, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Signup failed');
      handleAuthSuccess(data);
    } catch (error) {
      alert(error.message || 'Unable to signup');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    setGoogleLoading(true);
    window.location.href = `${BASE_URL}/api/auth/google/start`;
  };

  return (
    <motion.div 
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      // transition={{ type: "spring", stiffness: 100, damping: 15 }}
      className="min-h-[calc(100vh-6.5rem)] flex items-center justify-center bg-[#f4f7f5] py-2 sm:py-4 px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-4xl flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl overflow-hidden relative">
        
        {/* Left Side (Image & Brand) */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-[#e6f2ea] to-[#c8e6d2] flex-col justify-between relative overflow-hidden">
          <div className="z-10 relative p-6 pb-0 lg:p-8 lg:pb-0">
            <img src="/images/hygenix-logo.png" alt="Hygenix Logo" className="h-10 w-auto mb-4 mix-blend-multiply" />
            <h1 className="text-2xl lg:text-3xl font-extrabold text-[#112a18] leading-tight">
              Start your <br />
              <span className="text-[#2b5d39]">farming journey</span>
            </h1>
            <p className="mt-2 text-[#2b5d39]/80 text-sm lg:text-base font-medium max-w-sm">
              Unlock expert agricultural tools.
            </p>
          </div>
          <div className="relative mt-4 flex-grow block z-10 w-full mb-0">
             <img src="/images/loginsignupimages/signup.png" alt="Farming Fields" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-1/4 -right-16 w-80 h-80 bg-green-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Right Side (Form) */}
        <div className="w-full md:w-1/2 p-5 sm:p-7 lg:p-10 flex flex-col justify-center bg-white relative">
          <div className="md:hidden flex justify-center mb-3">
            <img src="/images/hygenix-logo.png" alt="Hygenix Logo" className="h-10 w-auto" />
          </div>

          <div className="mb-4 text-left">
            <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-0.5">Create an Account</h2>
            <p className="text-[10px] lg:text-xs text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-[#2b5d39] hover:text-green-600 transition-colors">
                Log in
              </Link>
            </p>
          </div>

          <form className="space-y-3" onSubmit={handleSignup}>
            <div>
              <label htmlFor="name" className="block text-[10px] font-semibold text-gray-500 uppercase mb-0.5">Full Name</label>
              <input id="name" name="name" type="text" required className="appearance-none block w-full px-4 py-2 border border-gray-300 rounded-xl text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2b5d39] transition-all text-xs" placeholder="Full Name" value={name} onChange={handleChange} />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="email-address" className="block text-[10px] font-semibold text-gray-500 uppercase mb-0.5">Email</label>
                <input id="email-address" name="email" type="email" required className="appearance-none block w-full px-4 py-2 border border-gray-300 rounded-xl text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2b5d39] transition-all text-xs" placeholder="Email" value={email} onChange={handleChange} />
              </div>
              <div>
                <label htmlFor="mobile" className="block text-[10px] font-semibold text-gray-500 uppercase mb-0.5">Mobile</label>
                <input id="mobile" name="mobile" type="tel" required className="appearance-none block w-full px-4 py-2 border border-gray-300 rounded-xl text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2b5d39] transition-all text-xs" placeholder="Mobile" value={mobile} onChange={handleChange} />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="password" className="block text-[10px] font-semibold text-gray-500 uppercase mb-0.5">Password</label>
                <input id="password" name="password" type="password" required className="appearance-none block w-full px-4 py-2 border border-gray-300 rounded-xl text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2b5d39] transition-all text-xs" placeholder="Password" value={password} onChange={handleChange} />
              </div>
              <div>
                <label htmlFor="confirmPassword" className="block text-[10px] font-semibold text-gray-500 uppercase mb-0.5">Confirm</label>
                <input id="confirmPassword" name="confirmPassword" type="password" required className="appearance-none block w-full px-4 py-2 border border-gray-300 rounded-xl text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2b5d39] transition-all text-xs" placeholder="Confirm" value={confirmPassword} onChange={handleChange} />
              </div>
            </div>

            <div className="pt-1">
              <button type="submit" disabled={loading} className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-md text-xs font-bold text-white bg-[#2b5d39] hover:bg-green-700 disabled:opacity-70 transition-all">
                {loading ? 'Please wait...' : 'Create Account'}
              </button>
            </div>
          </form>

          <div className="mt-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
              <div className="relative flex justify-center text-[10px]"><span className="px-4 bg-white text-gray-400 font-medium">Or continue with</span></div>
            </div>
            <div className="mt-3">
              <button onClick={handleGoogleSignup} disabled={googleLoading} className="w-full inline-flex justify-center items-center py-2.5 px-4 border border-gray-300 rounded-xl shadow-sm bg-white text-xs font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-70 transition-colors">
                <FcGoogle className="h-4 w-4 mr-2" /> {googleLoading ? 'Please wait...' : 'Sign up with Google'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Signup;
