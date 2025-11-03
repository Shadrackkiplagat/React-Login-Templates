import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import nature from '../assets/nature.jpg'

const Login3 = () => {
  const [showReset, setShowReset] = useState(false)

  return (
    <div
      className="relative h-screen flex bg-cover bg-center items-center justify-center"
      style={{ backgroundImage: `url(${nature})` }}
    >
      <AnimatePresence mode="wait">
        {!showReset ? (
          // --- Login Card ---
          <motion.div
            key="login"
            initial={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="relative z-10 bg-black/50 shadow-2xl rounded-2xl p-8 w-[400px] border border-white/50"
          >
            <h2 className="text-3xl font-semibold text-white text-center mb-8 drop-shadow-md">
              Welcome Back
            </h2>

            <form className="flex flex-col space-y-5">
              <input
                type="text"
                placeholder="Username"
                className="p-3 rounded-md bg-white/60 text-gray-900 placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
              />
              <input
                type="password"
                placeholder="Password"
                className="p-3 rounded-md bg-white/60 text-gray-900 placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
              />
              <p className="text-sm text-white mt-2 cursor-pointer">
                Forgot Password?{' '}
                <span
                  className="text-blue-300 hover:underline cursor-pointer"
                  onClick={() => setShowReset(true)}
                >
                  Click Here
                </span>
              </p>
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 rounded-md transition transform hover:scale-105"
              >
                Login
              </button>
            </form>

            <p className="text-sm text-gray-200 mt-6 text-center">
              Don’t have an account?{' '}
              <span className="text-blue-300 hover:underline cursor-pointer">
                Sign up
              </span>
            </p>
          </motion.div>
        ) : (
          // --- Reset Password Card ---
          <motion.div
            key="reset"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="relative z-10 bg-black/50 shadow-2xl rounded-2xl p-8 w-[400px] border border-white/50"
          >
            <h2 className="text-3xl font-semibold text-white text-center mb-8 drop-shadow-md">
              Reset Password
            </h2>

            <form className="flex flex-col space-y-5">
              <input
                type="email"
                placeholder="Enter your email"
                className="p-3 rounded-md bg-white/60 text-gray-900 placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 rounded-md transition transform hover:scale-105"
              >
                Send Reset Link
              </button>
            </form>

            <p className="text-sm text-gray-200 mt-6 text-center cursor-pointer">
              Remembered your password?{' '}
              <span
                className="text-blue-300 hover:underline"
                onClick={() => setShowReset(false)}
              >
                Back to Login
              </span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Login3
