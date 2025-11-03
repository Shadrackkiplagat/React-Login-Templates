import React from 'react'
import LoginSample5 from './LoginSample5/LoginSample5'
import ResetPassword from './ResetPassword/ResetPassword'
import { Routes, Route, BrowserRouter } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <BrowserRouter>
<Routes>
  <Route path="/" element={<LoginSample5 />} />
  <Route path="/reset-password" element={<ResetPassword />} />
</Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
