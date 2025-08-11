import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE } from "../App";

function ProfilePage() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ name: "", email: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  // Ambil token dari localStorage
  const token = localStorage.getItem("token");

  // Setup axios default header sekali saja
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      navigate("/login");
    }
  }, [token, navigate]);

  // Fetch profile
  const fetchProfile = async () => {
    try {
      const res = await axios.get(`${API_BASE}/profile`);
      setUser(res.data.data);
      setForm({
        name: res.data.data.name,
        email: res.data.data.email
      });
    } catch (err) {
      console.error(err.response?.data || err.message);
      setError("Gagal mengambil data user.");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Handle perubahan form
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Update profile
  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await axios.put(`${API_BASE}/profile`, form);
      setSuccess("Profil berhasil diperbarui!");
      setUser({ ...user, ...form });
      setEditMode(false);
    } catch (err) {
      setError(err.response?.data?.message || "Gagal memperbarui profil.");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="text-center mt-10 text-gray-600">Memuat data...</div>
    );
  }

  return (
    <div className="max-w-lg mx-auto bg-white shadow-md rounded p-6 mt-10">
      <h1 className="text-2xl font-bold text-blue-600 mb-6">Profil</h1>

      {error && <div className="mb-4 text-red-500 text-sm">{error}</div>}
      {success && <div className="mb-4 text-green-500 text-sm">{success}</div>}

      {!editMode ? (
        <>
          <p><strong>Nama:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <div className="mt-6 flex gap-3">
            <button
              onClick={() => setEditMode(true)}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
            >
              Edit Profil
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </>
      ) : (
        <form onSubmit={handleUpdate} className="space-y-4">
          <input
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            placeholder="Nama"
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            placeholder="Email"
          />
          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
            >
              Simpan
            </button>
            <button
              type="button"
              onClick={() => setEditMode(false)}
              className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
            >
              Batal
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default ProfilePage;

// import { useState, useEffect } from "react";
// import API from "../api";
// import { useNavigate } from "react-router-dom";

// export default function ProfilePage() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [form, setForm] = useState({ name: "", email: "" });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [message, setMessage] = useState("");
//   const [isEditing, setIsEditing] = useState(false);

//   const fetchProfile = async () => {
//     setLoading(true);
//     try {
//       const res = await API.get("/auth/profile");
//       const profileData = res.data.data || res.data;
//       setUser(profileData);
//       setForm({
//         name: profileData.name || "",
//         email: profileData.email || "",
//       });
//       setError("");
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       setError("Gagal mengambil data user.");
//       navigate("/login");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleUpdateProfile = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const res = await API.put("/auth/profile", form);
//       const updatedUser = res.data.data || res.data;
//       setUser(updatedUser);
//       setForm({
//         name: updatedUser.name || "",
//         email: updatedUser.email || "",
//       });
//       setMessage("Profil berhasil diperbarui.");
//       setIsEditing(false);
//       setError("");
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       setError("Gagal memperbarui profil.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return <p className="text-center mt-10">Memuat data...</p>;
//   }

//   return (
//     <div className="max-w-lg mx-auto bg-white shadow-lg rounded-lg p-6 mt-10">
//       <h1 className="text-2xl font-bold mb-4">Profil</h1>

//       {message && (
//         <div className="bg-green-100 text-green-700 px-4 py-2 rounded mb-3">
//           {message}
//         </div>
//       )}
//       {error && (
//         <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-3">
//           {error}
//         </div>
//       )}

//       {!isEditing ? (
//         <>
//           <p className="mb-2">
//             <strong>Nama:</strong> {user?.name}
//           </p>
//           <p className="mb-2">
//             <strong>Email:</strong> {user?.email}
//           </p>
//           <p className="mb-4">
//             <strong>Role:</strong> {user?.role}
//           </p>
//           <button
//             onClick={() => setIsEditing(true)}
//             className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
//           >
//             Edit Profil
//           </button>
//         </>
//       ) : (
//         <form onSubmit={handleUpdateProfile} className="space-y-4">
//           <div>
//             <label className="block font-medium">Nama</label>
//             <input
//               type="text"
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               className="w-full border rounded px-3 py-2"
//               required
//             />
//           </div>
//           <div>
//             <label className="block font-medium">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={form.email}
//               onChange={handleChange}
//               className="w-full border rounded px-3 py-2"
//               required
//             />
//           </div>
//           <div className="flex gap-2">
//             <button
//               type="submit"
//               disabled={loading}
//               className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
//             >
//               {loading ? "Menyimpan..." : "Simpan Perubahan"}
//             </button>
//             <button
//               type="button"
//               onClick={() => setIsEditing(false)}
//               className="bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 px-4 rounded"
//             >
//               Batal
//             </button>
//           </div>
//         </form>
//       )}
//     </div>
//   );
// }


// // import { useState, useEffect } from "react";
// // import axios from "axios";
// // import { API_BASE } from "../App";

// // function Profile({ token }) {
// //   const [user, setUser] = useState(null);
// //   const [edit, setEdit] = useState(false);
// //   const [form, setForm] = useState({ name: "", email: "" });
// //   const [error, setError] = useState("");
// //   const [success, setSuccess] = useState("");

// //   useEffect(() => {
// //     axios.get(`${API_BASE}/profile`, {
// //       headers: { Authorization: `Bearer ${token}` }
// //     })
// //       // .then(res => { setUser(res.data); setForm({ name: res.data.name, email: res.data.email }); })
// //       .then(res => { 
// //         setUser(res.data.data); 
// //         setForm({ name: res.data.data.name, email: res.data.data.email }); 
// //       })
// //       .catch(() => setError("Gagal mengambil data user."));
// //   }, [token]);

// //   const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

// //   const handleUpdate = async e => {
// //     e.preventDefault();
// //     setError(""); setSuccess("");
// //     try {
// //       const res = await axios.put(`${API_BASE}/profile`, form, {
// //         headers: { Authorization: `Bearer ${token}` }
// //       });
// //       setUser(res.data.user);
// //       setSuccess("Profil berhasil diupdate.");
// //       setEdit(false);
// //     } catch (err) {
// //       setError(err.response?.data?.message || "Update gagal.");
// //     }
// //   };

// //   if (!user) return <div className="text-center text-gray-500">Memuat data...</div>;

// //   return (
// //     <div className="bg-white shadow rounded p-8">
// //       <h2 className="text-2xl font-bold mb-6 text-blue-600">Profile</h2>
// //       <div className="mb-4">
// //         <div className="text-gray-700 mb-2"><span className="font-semibold">Nama  :</span> {user.name}</div>
// //         <div className="text-gray-700 mb-2"><span className="font-semibold">Email :</span> {user.email}</div>
// //         <div className="text-gray-700 mb-2"><span className="font-semibold">Role  :</span> {user.role}</div>
// //       </div>
// //       {edit ? (
// //         <form onSubmit={handleUpdate} className="space-y-4 mb-2">
// //           <input name="name" type="text" required placeholder="Nama"
// //             className="w-full border px-3 py-2 rounded"
// //             value={form.name} onChange={handleChange} />
// //           <input name="email" type="email" required placeholder="Email"
// //             className="w-full border px-3 py-2 rounded"
// //             value={form.email} onChange={handleChange} />
// //           <div className="flex space-x-2">
// //             <button type="submit"
// //               className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 font-semibold">Simpan</button>
// //             <button type="button"
// //               className="bg-gray-300 text-gray-700 px-4 py-2 rounded" onClick={() => setEdit(false)}>Batal</button>
// //           </div>
// //         </form>
// //       ) : (
// //         <button onClick={() => setEdit(true)}
// //           className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 font-semibold">Edit Profile</button>
// //       )}
// //       {success && <div className="mt-4 text-green-600 text-sm">{success}</div>}
// //       {error && <div className="mt-4 text-red-500 text-sm">{error}</div>}
// //     </div>
// //   );
// // }
