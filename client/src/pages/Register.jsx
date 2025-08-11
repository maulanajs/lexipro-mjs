import React, { useState } from 'react';
import { BookOpen, Eye, EyeOff, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToUpdates, setAgreeToUpdates] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    // Handle register logic here
    console.log('Register attempt');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Side - Illustration */}
        <div className="lg:w-1/2 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 p-8 lg:p-12 flex flex-col justify-center">
          <div className="max-w-md mx-auto lg:mx-0">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-10 h-10 text-cyan-600 drop-shadow" />
              <span className="text-3xl font-extrabold text-cyan-700 dark:text-white tracking-tight font-heading drop-shadow-sm">
                LexiPro
              </span>
            </div>
            
            {/* Welcome Message */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Ayo Bergabung dengan LexiPro!
            </h1>
            
            {/* 3D Illustration */}
            <div className="relative mt-12 lg:mt-20">
              <div className="w-full h-80 lg:h-96 bg-gradient-to-br from-cyan-100 to-blue-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl shadow-2xl flex items-center justify-center relative overflow-hidden">
                {/* Control Panel */}
                <div className="absolute left-1/4 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-32 bg-white dark:bg-gray-600 rounded-xl shadow-lg border-2 border-cyan-200 dark:border-cyan-700 p-4">
                  {/* Sliders */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full">
                        <div className="w-8 h-2 bg-green-500 rounded-full"></div>
                      </div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full">
                        <div className="w-6 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full">
                        <div className="w-10 h-2 bg-orange-500 rounded-full"></div>
                      </div>
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full">
                        <div className="w-4 h-2 bg-purple-500 rounded-full"></div>
                      </div>
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full">
                        <div className="w-7 h-2 bg-pink-500 rounded-full"></div>
                      </div>
                      <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
                    </div>
                  </div>
                  
                  {/* Dials */}
                  <div className="flex gap-2 mb-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-6 h-6 bg-white dark:bg-gray-500 rounded-full border border-gray-300 dark:border-gray-600 relative">
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-0.5 h-2 bg-gray-600 dark:bg-gray-300 rotate-45"></div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Buttons Grid */}
                  <div className="grid grid-cols-3 gap-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                      <div key={i} className={`w-4 h-4 rounded ${i % 2 === 0 ? 'bg-gray-300 dark:bg-gray-500' : 'bg-gray-600 dark:bg-gray-700'}`}></div>
                    ))}
                  </div>
                </div>
                
                {/* Character */}
                <div className="absolute right-1/4 bottom-1/4 transform translate-x-1/2">
                  {/* Head */}
                  <div className="w-12 h-12 bg-orange-300 rounded-full relative">
                    <div className="absolute top-2 left-2 w-8 h-8 bg-orange-200 rounded-full"></div>
                  </div>
                  
                  {/* Body */}
                  <div className="w-16 h-20 bg-orange-400 rounded-t-2xl mt-2 relative">
                    {/* Arms */}
                    <div className="absolute -left-2 top-4 w-4 h-8 bg-orange-300 rounded-full transform rotate-12"></div>
                    <div className="absolute -right-2 top-4 w-4 h-8 bg-orange-300 rounded-full transform rotate-12"></div>
                    
                    {/* Legs */}
                    <div className="absolute bottom-0 left-2 w-6 h-8 bg-cyan-500 rounded-t-full"></div>
                    <div className="absolute bottom-0 right-2 w-6 h-8 bg-cyan-500 rounded-t-full"></div>
                  </div>
                  
                  {/* Tablet */}
                  <div className="absolute -right-4 top-8 w-8 h-6 bg-gray-300 dark:bg-gray-600 rounded-lg border border-gray-400 dark:border-gray-500">
                    <div className="w-6 h-4 bg-blue-400 rounded mx-1 mt-1"></div>
                  </div>
                </div>
                
                {/* Screwdriver */}
                <div className="absolute bottom-8 left-8 transform rotate-45">
                  <div className="w-8 h-2 bg-yellow-400 rounded-full"></div>
                  <div className="w-2 h-6 bg-yellow-600 rounded-full ml-3"></div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-4 h-4 bg-yellow-400 rounded-full animate-bounce"></div>
                <div className="absolute top-8 right-8 w-3 h-3 bg-pink-400 rounded-full animate-pulse"></div>
                <div className="absolute bottom-8 right-8 w-5 h-5 bg-green-400 rounded-full animate-bounce-slow"></div>
                
                {/* Dashed lines */}
                <div className="absolute top-1/4 left-1/4 w-16 h-0.5 border-t-2 border-dashed border-cyan-400"></div>
                <div className="absolute bottom-1/4 right-1/4 w-12 h-0.5 border-t-2 border-dashed border-cyan-400"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Register Form */}
        <div className="lg:w-1/2 p-8 lg:p-12 flex items-center justify-center">
          <div className="w-full max-w-md">
            {/* Form Header */}
            <div className="text-center lg:text-left mb-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
                  Buat Akun LexiPro
                </h2>
                <div className="text-sm">
                  <span className="text-gray-600 dark:text-gray-300">Sudah memiliki akun? </span>
                  <button
                    onClick={handleLogin}
                    className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-semibold transition-colors"
                  >
                    Masuk
                  </button>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Silahkan isi form berikut untuk melanjutkan.
              </p>
            </div>

            {/* Register Form */}
            <form onSubmit={handleRegister} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-all duration-200"
                    placeholder="Email"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    required
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-all duration-200"
                    placeholder="Password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password Field */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Konfirmasi Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    required
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-all duration-200"
                    placeholder="Konfirmasi Password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Agreement Checkbox */}
              <div>
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={agreeToUpdates}
                    onChange={(e) => setAgreeToUpdates(e.target.checked)}
                    className="w-4 h-4 text-cyan-600 bg-gray-100 border-gray-300 rounded focus:ring-cyan-500 dark:focus:ring-cyan-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600 mt-1"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                    Saya bersedia menerima update informasi dari LexiPro
                  </span>
                </label>
              </div>

              {/* Register Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-500 hover:from-cyan-700 hover:to-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Daftar
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Social Register */}
            <div className="mt-8 space-y-3">
              <button className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-semibold py-3 px-6 rounded-lg transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center justify-center gap-3 shadow-sm">
                <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">G</div>
                Daftar Menggunakan Google
              </button>
              <button className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-semibold py-3 px-6 rounded-lg transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center justify-center gap-3 shadow-sm">
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">f</div>
                Daftar Menggunakan Facebook
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register; 