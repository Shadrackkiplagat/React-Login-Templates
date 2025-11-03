import React from 'react'
import Login2 from './LoginSample2/LoginSample2'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ResetPassword from './ResetPassword/ResetPassword'

const App = () => {
  return (
    <div>
     <Router>
    <Routes>
      <Route path='/' element={<Login2/>}/>
      <Route path='/reset-password' element={<ResetPassword/>}/>
    </Routes>
     </Router>
      
    </div>
  )
}

export default App
