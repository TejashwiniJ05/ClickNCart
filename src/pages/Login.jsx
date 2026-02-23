import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { loginUser, googleLogin } from "../services/authServices";
import "../styles/form.css";
import { FcGoogle } from "react-icons/fc";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Clear email/password on mount to prevent autofill
  useEffect(() => {
    setEmail("");
    setPassword("");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await loginUser(email, password);

      // Save role in localStorage after manual login
      localStorage.setItem("role", user.role || "customer");

      alert(`Login successful! Welcome ${user.email}`);
      navigate("/dashboard/user", { replace: true });
    } catch (err) {
      alert(err.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const user = await googleLogin();
      localStorage.setItem("role", user.role || "customer");
      alert(`Google login successful! Welcome ${user.email}`);
      navigate("/", { replace: true }); // instead of /dashboard/user
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <Layout>
      <div className="form-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit} autoComplete="off">
          {/* Hidden dummy field to prevent autofill */}
          <input type="text" style={{ display: "none" }} />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="off"
          />
          <input
            type="password"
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

        <p style={{ marginTop: "10px", textAlign: "center" }}>
          <a href="/forgot-password">Forgot Password?</a>
        </p>

        <button
          type="button"
          style={{
            marginTop: "10px",
            background: "#fff",
            color: "#000",
            width: "100%",
            padding: "10px",
            border: "none",
            borderRadius: "5px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            cursor: "pointer",
          }}
          onClick={handleGoogleLogin}
        >
          <FcGoogle style={{ fontSize: "1.5rem" }} />
          Login with Google
        </button>
      </div>
    </Layout>
  );
}

export default Login;
