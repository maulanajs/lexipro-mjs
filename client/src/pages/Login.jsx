import React, { useState } from 'react';
import { BookOpen, Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login attempt');
  };

  const handleRegister = () => {
    navigate('/register');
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
              Halo, Selamat Datang Kembali di LexiPro
            </h1>
            
            {/* 3D Illustration */}
            <div className="relative mt-12 lg:mt-20">
              <div className="w-full h-80 lg:h-96 bg-gradient-to-br from-cyan-100 to-blue-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl shadow-2xl flex items-center justify-center relative overflow-hidden">
                {/* Door */}
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-48 bg-white dark:bg-gray-600 rounded-lg shadow-lg border-4 border-cyan-200 dark:border-cyan-700">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-cyan-400 rounded-full"></div>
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
                    <div className="absolute -right-2 top-4 w-4 h-8 bg-orange-300 rounded-full transform -rotate-12"></div>
                    
                    {/* Legs */}
                    <div className="absolute bottom-0 left-2 w-6 h-8 bg-cyan-500 rounded-t-full"></div>
                    <div className="absolute bottom-0 right-2 w-6 h-8 bg-cyan-500 rounded-t-full"></div>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-4 h-4 bg-yellow-400 rounded-full animate-bounce"></div>
                <div className="absolute top-8 right-8 w-3 h-3 bg-pink-400 rounded-full animate-pulse"></div>
                <div className="absolute bottom-8 left-8 w-5 h-5 bg-green-400 rounded-full animate-bounce-slow"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="lg:w-1/2 p-8 lg:p-12 flex items-center justify-center">
          <div className="w-full max-w-md">
            {/* Form Header */}
            <div className="text-center lg:text-left mb-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                Masuk ke LexiPro
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Silahkan masukkan informasi akun kamu.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-6">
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
                    placeholder="Masukkan email kamu"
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
                    placeholder="Masukkan password kamu"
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

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-cyan-600 bg-gray-100 border-gray-300 rounded focus:ring-cyan-500 dark:focus:ring-cyan-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-200">Ingat saya</span>
                </label>
                <button
                  type="button"
                  className="text-sm text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-medium transition-colors"
                >
                  Lupa password?
                </button>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-500 hover:from-cyan-700 hover:to-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Masuk
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Social Login */}
            <div className="mt-8 space-y-3">
              <button className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-semibold py-3 px-6 rounded-lg transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center justify-center gap-3 shadow-sm">
                <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">G</div>
                Masuk Dengan Google
              </button>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-3 shadow-sm">
                <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center text-blue-600 text-xs font-bold">f</div>
                Masuk Dengan Facebook
              </button>
            </div>

            {/* Register Link */}
            <div className="mt-8 text-center">
              <span className="text-gray-600 dark:text-gray-300">Belum memiliki akun? </span>
              <button
                onClick={handleRegister}
                className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-semibold transition-colors"
              >
                Daftar Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login; 