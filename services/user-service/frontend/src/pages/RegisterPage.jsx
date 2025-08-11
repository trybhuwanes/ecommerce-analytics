import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE } from "../App";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setError(""); setSuccess("");
    try {
      await axios.post(`${API_BASE}/register`, form);
      setSuccess("Registrasi berhasil! Silakan login.");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="bg-white shadow rounded p-8">
      <h2 className="text-2xl font-bold mb-6 text-blue-600">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" type="text" required placeholder="Nama"
          className="w-full border px-3 py-2 rounded"
          value={form.name} onChange={handleChange} />
        <input name="email" type="email" required placeholder="Email"
          className="w-full border px-3 py-2 rounded"
          value={form.email} onChange={handleChange} />
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
        >
          <option value="role">Role</option>
          <option value="customer">Customer</option>
          <option value="admin">Admin</option>
          <option value="analyst">Analyst</option>
        </select>
        <input name="password" type="password" required placeholder="Password"
          className="w-full border px-3 py-2 rounded"
          value={form.password} onChange={handleChange} />
        <button type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold">Register</button>
      </form>
      {success && <div className="mt-4 text-green-600 text-sm">{success}</div>}
      {error && <div className="mt-4 text-red-500 text-sm">{error}</div>}
    </div>
  );
}

export default Register;