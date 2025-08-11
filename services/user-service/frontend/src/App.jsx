import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import { useState } from "react";

export const API_BASE = "http://localhost:8001/api/auth";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  // Logout
  // const handleLogout = () => {
  //   setToken("");
  //   localStorage.removeItem("token");
  // };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <nav className="flex items-center justify-between px-8 py-4 bg-white shadow">
          <div>
            <Link to="/" className="font-bold text-lg text-blue-700">AuthApp</Link>
          </div>
          <div className="space-x-4">
            {!token ? (
              <>
                <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
                <Link to="/register" className="text-blue-600 hover:underline">Register</Link>
              </>
            ) : (
              <>
                <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
                <Link to="/register" className="text-blue-600 hover:underline">Register</Link>
                {/* <Link to="/profile" className="text-blue-600 hover:underline">Profile</Link> */}
                {/* <button onClick={handleLogout} className="text-red-500 hover:underline">Logout</button> */}
              </>
            )}
            {/* <Link to="/forgot-password" className="text-blue-600 hover:underline">Forgot Password</Link> */}
          </div>
        </nav>
        <div className="max-w-lg mx-auto mt-12">
          <Routes>
            <Route path="/" element={<Navigate to={token ? "/profile" : "/login"} />} />
            <Route path="/login" element={<LoginPage setToken={setToken} />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/profile" element={token ? <ProfilePage token={token} /> : <Navigate to="/login" />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="*" element={<div className="text-center text-red-600">404 Not Found</div>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
