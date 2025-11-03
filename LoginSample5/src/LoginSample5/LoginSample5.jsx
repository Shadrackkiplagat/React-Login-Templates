import React from 'react'
import { Link } from 'react-router-dom'

const LoginSample5 = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-800">
        <div className="bg-gray-100 p-8 rounded-2xl shadow-md w-full max-w-md"
        >   
            <h1 className="text-2xl font-bold mb-4">Login</h1>
            <form>    
                <div className="mb-4">            
                    <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email:</label>
                    <input type="email" id="email" name="email" className="w-full px-3 py-2 border border-gray-300 rounded" required />
                </div>    
                <div className="mb-4">            
                    <label htmlFor="password" className="block text-gray-700 font-bold mb-2 flex justify-between">Password: </label> 
                    <input type="password" id="password" name="password" className="w-full px-3 py-2 border border-gray-300 rounded" required />
                </div> 
                <p className="mb-4">Forgot your password? <span className=" text-blue-500 hover:underline cursor-pointer "><Link to="/reset-password"> Reset Password</Link>    </span></p>   
                  <div className="mb-4 flex flex-col gap-4">
                <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Login</button>   
                <p>Don't have an account? <a href="#" className="text-blue-500 hover:underline">Sign up</a></p> 
                </div>
            </form>    
        </div>
        
      
    </div>
  )
}

export default LoginSample5
