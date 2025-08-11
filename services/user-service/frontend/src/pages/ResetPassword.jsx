import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE } from "../App";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const email = searchParams.get("email");
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(""); setError("");
    try {
      await axios.post(`${API_BASE}/reset-password`, {
        token, email, password, password_confirmation: passwordConfirmation
      });
      setMessage("Password berhasil direset! Anda akan diarahkan ke login.");
      setTimeout(() => navigate("/login"), 1800);
    } catch (err) {
      setError(err.response?.data?.message || "Terjadi kesalahan.");
    }
  };

  if (!token || !email) {
    return (
      <div className="bg-white shadow rounded p-8 text-center text-red-600">
        Token atau email tidak valid.
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded p-8">
      <h2 className="text-2xl font-bold mb-6 text-blue-600">Reset Password</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" value={email} disabled
          className="w-full border px-3 py-2 rounded bg-gray-100" />
        <input type="password" required placeholder="Password baru"
          className="w-full border px-3 py-2 rounded"
          value={password} onChange={e => setPassword(e.target.value)} />
        <input type="password" required placeholder="Konfirmasi password baru"
          className="w-full border px-3 py-2 rounded"
          value={passwordConfirmation} onChange={e => setPasswordConfirmation(e.target.value)} />
        <button type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold">Reset Password</button>
      </form>
      {message && <div className="mt-4 text-green-600 text-sm">{message}</div>}
      {error && <div className="mt-4 text-red-500 text-sm">{error}</div>}
    </div>
  );
}

export default ResetPassword;