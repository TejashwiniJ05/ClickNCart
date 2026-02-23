import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { loginAdmin } from "../services/authServices";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Random names to prevent Chrome autofill
  const emailName = "email_" + Math.random().toString(36).substring(2, 8);
  const passwordName = "password_" + Math.random().toString(36).substring(2, 8);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await loginAdmin(email, password);
      localStorage.setItem("role", user.role);
      navigate("/dashboard/admin");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <Layout>
      <div className="form-box">
        <h2>Admin Login</h2>
        <form onSubmit={handleSubmit} autoComplete="off">
          {/* Hidden dummy input */}
          <input type="text" style={{ display: "none" }} />

          <input
            type="email"
            name={emailName}        // random name
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="off"
          />
          <input
            type="password"
            name={passwordName}     // random name
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="new-password"
          />
          <button
            type="submit"
            style={{
              backgroundColor: "#1e40af",
              color: "#fff",
              padding: "10px",
              width: "100%",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "1rem",
              marginTop: "10px",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#1e40af")}
          >
            Login
          </button>
        </form>
      </div>
    </Layout>
  );
}

export default AdminLogin;
