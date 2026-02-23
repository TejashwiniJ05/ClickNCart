import React, { useState } from "react";
import Layout from "../components/Layout";
import "../styles/adminDashboard.css";
import { getUserByCustomId } from "../services/adminServices";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


function AdminDashboard() {
  const [searchId, setSearchId] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const id = searchId.trim();
    if (!id) {
      setError("Please enter a Custom ID.");
      setUser(null);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const userData = await getUserByCustomId(id);
      setUser(userData);
    } catch (err) {
      setUser(null);
      setError(err.message || "User not found");
    } finally {
      setLoading(false);
    }
  };
  const navigate = useNavigate();

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    if (!user) {
      navigate("/login/user");
    }
  });
  return () => unsubscribe();
}, []);


  return (
    <Layout>
      <div className="admin-dashboard">
        <h2 className="admin-title">Admin Dashboard</h2>

        <form className="search-box" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Enter Custom ID (U0260001)"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {error && <div style={{ color: "crimson", marginTop: 12 }}>{error}</div>}

        <div style={{ marginTop: 20 }}>
          {loading ? (
            <div>Loading...</div>
          ) : user ? (
            <div className="user-card">
              <h3>User Details</h3>
              <p><strong>Custom ID:</strong> {user.id}</p>
              <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Mobile:</strong> {user.mobile}</p>
              <p><strong>Auth UID:</strong> {user.authUid}</p>
              <p><strong>Role:</strong> {user.role}</p>
            </div>
          ) : (
            <div style={{ padding: 20, background: "#f8f8f8", borderRadius: 6 }}>
              <em>Search by Custom ID to display user details.</em>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default AdminDashboard;