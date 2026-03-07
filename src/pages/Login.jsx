import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { loginUser, googleLogin } from "../services/authServices";
import { FcGoogle } from "react-icons/fc";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    setEmail("");
    setPassword("");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = await loginUser(email, password);

      localStorage.setItem("role", user.role || "customer");

      alert(`Login successful! Welcome ${user.email}`);

      navigate("/dashboard/user", { replace: true });
    } catch (err) {
      console.log("Login error:", err); // for debugging
      alert("Login failed. Please try again."); // generic error message
      setEmail("");
      setPassword("");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const user = await googleLogin();

      localStorage.setItem("role", user.role || "customer");

      alert(`Google login successful! Welcome ${user.email}`);

      navigate("/dashboard/user", { replace: true });
    } catch (err) {
      console.log("Google login error:", err); // for debugging
      alert("Login failed. Please try again."); // generic error message
      setEmail("");
      setPassword("");
    }
  };

  return (
    <Layout>
      <div className="login-container">
        <h2>Login</h2>

        <form onSubmit={handleSubmit} autoComplete="off">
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

          {/* Login Button */}
          <button type="submit" className="primary-btn">
            Login
          </button>
        </form>

        <div className="login-footer">
          <a href="/forgot-password">Forgot Password?</a>
          <span onClick={() => navigate("/register")}>
            New User? Register
          </span>
        </div>

        {/* Google Login Button */}
        <button
          type="button"
          className="google-btn"
          onClick={handleGoogleLogin}
        >
          <FcGoogle size={22} />
          Login with Google
        </button>
      </div>
    </Layout>
  );
}

export default Login;