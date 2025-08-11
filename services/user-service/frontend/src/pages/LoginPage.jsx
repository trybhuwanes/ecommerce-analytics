import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE } from "../App";

function Login({ setToken }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post(`${API_BASE}/login`, form);
      setToken(res.data.access_token);
      localStorage.setItem("token", res.data.access_token);
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="bg-white shadow rounded p-8">
      <h2 className="text-2xl font-bold mb-6 text-blue-600">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="email" type="email" required placeholder="Email"
          className="w-full border px-3 py-2 rounded"
          value={form.email} onChange={handleChange} />
        <input name="password" type="password" required placeholder="Password"
          className="w-full border px-3 py-2 rounded"
          value={form.password} onChange={handleChange} />
        <a href="/forgot-password" className="text-blue-600 hover:underline">Forgot Password?</a>
        <button type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold mt-4">Login</button>
      </form>
      {error && <div className="mt-4 text-red-500 text-sm">{error}</div>}
    </div>
  );
}

export default Login;