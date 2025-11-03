import React, { useState } from "react";
import { motion } from "framer-motion";

const Login4 = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="flex items-center justify-center h-screen bg-cover bg-center px-4"
      style={{ backgroundColor: "#1e3a8a" }}
    >
      {/* Flip Card Container */}
      <motion.div
        className="relative w-full max-w-sm sm:max-w-md md:max-w-lg h-[420px] perspective"
        style={{ perspective: 1000 }}
      >
        <motion.div
          className="absolute w-full h-full transition-transform duration-700 preserve-3d"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* FRONT SIDE - Login */}
          <div
            className="absolute w-full h-full bg-white/10 backdrop-blur-md border border-white/20
            rounded-2xl p-6 sm:p-8 shadow-2xl backface-hidden flex flex-col justify-center"
            style={{ backfaceVisibility: "hidden" }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-blue-300 text-center mb-6 drop-shadow-md">
              Welcome Back
            </h2>

            <form className="flex flex-col space-y-4">
              <input
                type="text"
                placeholder="Username"
                className="p-3 rounded-md bg-white/70 text-gray-900 placeholder-gray-700
                focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md hover:bg-white/80 transition"
              />
              <input
                type="password"
                placeholder="Password"
                className="p-3 rounded-md bg-white/70 text-gray-900 placeholder-gray-700
                focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md hover:bg-white/80 transition"
              />
              <p className="text-white text-sm text-right">
                Forgot Password?{" "}
                <span
                  onClick={() => setIsFlipped(true)}
                  className="text-blue-300 hover:underline cursor-pointer"
                >
                  Reset
                </span>
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 
                text-white py-2 rounded-md transition transform  font-medium"
              >
                Login
              </motion.button>
            </form>

            <p className="text-sm text-gray-200 mt-6 text-center">
              Don’t have an account?{" "}
              <span className="text-blue-300 hover:underline cursor-pointer">
                Sign up
              </span>
            </p>
          </div>

          {/* BACK SIDE - Reset Password */}
          <div
            className="absolute w-full h-full bg-white/10 backdrop-blur-md border border-white/20
            rounded-2xl p-6 sm:p-8 shadow-2xl rotate-y-180 backface-hidden flex flex-col justify-center"
            style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-blue-300 text-center mb-6 drop-shadow-md">
              Reset Password
            </h2>

            <form className="flex flex-col space-y-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="p-3 rounded-md bg-white/70 text-gray-900 placeholder-gray-700
                focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-md hover:bg-white/80 transition"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 
                text-white py-2 rounded-md transition transform   font-medium"
              >
                Send Reset Link
              </motion.button>
            </form>

            <p
              className="text-sm text-blue-300 hover:underline text-center mt-6 cursor-pointer"
              onClick={() => setIsFlipped(false)}
            >
              Back to Login
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login4;
