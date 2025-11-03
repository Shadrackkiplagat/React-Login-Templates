import React from "react";
import kilima from "../assets/kilima.jpg";
import { Link } from "react-router-dom"; 

const Login2 = () => {
  return (
    <div
      className="relative h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${kilima})` }}
      
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-blue-900/40 to-blue-500/30"></div>

      {/* Login Card */}
      <div className="relative z-10 bg-white/20  shadow-2xl rounded-2xl p-8 w-[400px] border border-white/30">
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
          /><p className="text-sm text-gray-200 mt-6 text-center">Forgot password? <span className="text-blue-300 hover:underline cursor-pointer"><Link to="/reset-password">Reset</Link> </span></p>
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-2 rounded-md transition transform hover:scale-105 shadow-lg shadow-blue-500/40"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-gray-200 mt-6 text-center">
          Don’t have an account?{" "}
          <span className="text-blue-300 hover:underline cursor-pointer">
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login2;
