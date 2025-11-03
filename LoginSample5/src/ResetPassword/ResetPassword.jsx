import React from 'react'
import { Link } from 'react-router-dom'

const ResetPassword = () => {
  return (
      <div className="min-h-screen flex items-center justify-center bg-green-800">
        <div className="bg-gray-100 p-8 rounded-2xl shadow-md w-full max-w-md" >
            <h1 className="text-2xl font-bold mb-4">Reset Password</h1>
            <form>    
                <div className="mb-4">            
                    <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email:</label>
                    <input type="email" id="email" name="email" className="w-full px-3 py-2 border border-gray-300 rounded" required />
                </div>    
                <div className="mb-4">      
                    <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Send Reset Link</button>
                </div>          
                   <p>Remembered your password? <a href="#" className="text-blue-500 hover:underline"><Link to="/"> Login </Link></a></p>
                 
            </form>

    </div>
    
  </div>
  )
}

export default ResetPassword
