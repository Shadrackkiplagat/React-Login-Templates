import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import sandune from "../assets/sandune.avif";

const Resetpassword = () => {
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
        initial={{ opacity: 0, x: 200, rotateY: -35, scale: 0.9,}}
        animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, x: 150, rotateY: -25, scale: 0.95, filter: "blur(6px)" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="-ml-[8%] backdrop-blur-sm"
      >
        <h1 className="text-3xl text-white mt-40">Reset Your Password</h1>
        <p className="text-sm text-white mt-2">
          Please enter your email to receive a reset link.
        </p>

        <div className="mt-4">
          <input
            type="text"
            placeholder="Email"
            className="w-72 h-10 rounded border border-gray-300 pl-2"
          />
        </div>

        <div className="mt-2">
          <button className="w-72 h-10 bg-blue-600 text-white rounded">
            Send Reset Link
          </button>
        </div>

        <p className="text-sm text-white mt-4">
          Remembered your password?
          <span className="text-blue-300 ml-1">
            <Link to="/">Login</Link>
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default Resetpassword;
