import { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import "./css/Login.css";
import api from "../../services/api";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Email Required",
        text: "Please enter your email address to continue.",
      });
      return;
    }

    setLoading(true);

    api
      .post("/forgot-password", { email })
      .then((response) => {
        Swal.fire({
          icon: "success",
          title: "Reset Link Sent",
          text: response.data.message || "If this email exists, reset instructions have been sent.",
        });
        setEmail("");
      })
      .catch((error) => {
        console.error(error);

        Swal.fire({
          icon: "error",
          title: "Reset Failed",
          text:
            error.response?.data?.message ||
            "Unable to send password reset instructions right now.",
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="login-page">
      <nav className="navbar">
        <div className="navbar-logo">Laravel React App</div>

        <div className="navbar-links">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/login" className="signup-btn">
            Back to Login
          </Link>
        </div>
      </nav>

      <div className="login-card">
        <h2>Forgot Password?</h2>

        <p className="subtitle">
          Enter your email address and we will send you reset instructions.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <p className="register-text">
          Remembered your password? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;