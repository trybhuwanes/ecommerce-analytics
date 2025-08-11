import { useState } from "react";
import axios from "axios";
import { API_BASE } from "../App";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); setError("");
    try {
      await axios.post(`${API_BASE}/forgot-password`, { email });
      setMessage("Link reset password telah dikirim ke email Anda.");
    } catch (err) {
      setError(err.response?.data?.message || "Terjadi kesalahan.");
    }
  };

  return (
    <div className="bg-white shadow rounded p-8">
      <h2 className="text-2xl font-bold mb-6 text-blue-600">Forgot Password</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" required placeholder="Email"
          className="w-full border px-3 py-2 rounded"
          value={email} onChange={e => setEmail(e.target.value)} />
        <button type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold">Kirim Link Reset</button>
      </form>
      {message && <div className="mt-4 text-green-600 text-sm">{message}</div>}
      {error && <div className="mt-4 text-red-500 text-sm">{error}</div>}
    </div>
  );
}

export default ForgotPassword;