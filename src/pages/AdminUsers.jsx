import React, { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";   // ✅ Add layout
import "../styles/adminDashboard.css";
import "../styles/adminUsers.css";
import { getUserByCustomId, getAllUsers } from "../services/adminServices";
import { useNavigate } from "react-router-dom";


function AdminUsers() {
  const navigate = useNavigate();


  const [searchTerm, setSearchTerm] = useState("");
  const [allUsers, setAllUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  // Fetch all users
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const users = await getAllUsers();
        setAllUsers(users);
        setFilteredUsers(users);
      } catch {
        setError("Failed to fetch users");
      }
      setLoading(false);
    };
    fetchUsers();
  }, []);


  // 🔍 FILTER LOGIC
  useEffect(() => {
    const filtered = allUsers.filter((u) =>
      `${u.customId} ${u.firstName} ${u.lastName} ${u.email} ${u.role}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, allUsers]);


  const handleSearch = async (e) => {
    e.preventDefault();


    if (!searchTerm.trim()) {
      setFilteredUsers(allUsers);
      return;
    }


    setLoading(true);
    setError("");


    try {
      const result = await getUserByCustomId(searchTerm.trim());
      if (result) {
        setFilteredUsers([result]);
      } else {
        setFilteredUsers([]);
        setError("User not found");
      }
    } catch {
      setError("Something went wrong");
    }


    setLoading(false);
  };


  return (
    <AdminLayout>
      <div className="admin-dashboard admin-users-page">


        {/* BACK BUTTON BELOW NAVBAR */}
        <div style={{ position: "relative", zIndex: 1, marginTop: "80px", textAlign: "left" }}>
          <button className="back-btn" onClick={() => navigate("/dashboard/admin")}>
            ← Back to Dashboard
          </button>
        </div>


        {/* HEADING CENTERED */}
        <h2 className="admin-title" style={{ textAlign: "center", marginTop: "15px" }}>
          Admin User Management
        </h2>


        {/* SEARCH CARD */}
        <div className="search-card">
          <h3 className="search-title">Search Users</h3>


          <form className="search-box" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search by ID, name, email or role..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setError("");
              }}
            />
            <button type="submit">Search</button>
          </form>
        </div>


        {error && <div className="error-text">{error}</div>}


        {/* TABLE */}
        <div className="table-container">
          <h3 className="search-title">Users List</h3>


          {loading ? (
            <div className="empty-box">Loading...</div>
          ) : filteredUsers.length === 0 ? (
            <div className="empty-box">No users found</div>
          ) : (
            <table className="user-table">
              <thead>
                <tr>
                  <th>Custom ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>


              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u.customId || u.id}>
                    <td>{u.customId || u.id}</td>
                    <td>{u.firstName} {u.lastName}</td>
                    <td>{u.email}</td>
                    <td>{u.mobile || "-"}</td>
                    <td>
                      <span className={`role-badge ${u.role}`}>
                        {u.role}
                      </span>
                    </td>


                    <td className="action-buttons">
                      <button
                        className="edit-btn"
                        onClick={() =>
                          navigate(`/admin/users/edit/${u.customId || u.id}`)
                        }
                      >
                        Edit
                      </button>


                      <button
                        className="delete-btn"
                        onClick={() => alert("Delete coming soon!")}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>


      </div>
    </AdminLayout>
  );
}


export default AdminUsers;