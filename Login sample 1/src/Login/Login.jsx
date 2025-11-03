import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import sandune from "../assets/sandune.avif";

const Login = () => {
  return (
    <div
      className="h-screen flex bg-gradient-to-l from-black via-blue-800 to-blue-500"
      style={{ perspective: "1200px" }}
    >
      {/* Static Image Section */}
      <div>
        <img
          src={sandune}
          alt="Sandune"
          className="w-[80%] h-[100%] object-cover rounded"
        />
      </div>

      {/* Animated Form Section */}
      <motion.div
        initial={{ opacity: 0, x: -50, rotateY: 25, scale: 0.95,  }}
        animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, x: -200, rotateY: 35, scale: 0.9, filter: "blur(8px)" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="-ml-[5%] backdrop-blur-sm"
      >
        <h1 className="text-6xl text-white mt-32">Welcome Back!</h1>
        <p className="text-xl text-white mt-2">Please enter your details.</p>

        <div className="mt-6">
          <input
            type="text"
            placeholder="Email"
            className="w-full h-10 rounded border border-gray-300 pl-2"
          />
        </div>

        <div className="mt-6">
          <input
            type="password"
            placeholder="Password"
            className="w-full h-10 rounded border border-gray-300 pl-2"
          />
        </div>

        <p className="text-sm text-white mt-2">
          Forgot Password?
          <span className="text-blue-300 ml-1">
            <Link to="/reset-password">Click Here</Link>
          </span>
        </p>

        <div className="mt-6">
          <button className="w-full h-10 bg-blue-600 text-white rounded">
            Login
          </button>
        </div>

        <p className="text-xl text-white mt-4">
          Don't have an account?
          <span className="text-blue-300 ml-1">Sign Up</span>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
