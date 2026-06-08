import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import "./css/Login.css";
import api from "../../services/api";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.error) {
      Swal.fire({
        icon: "error",
        title: location.state?.title || 'Warning',
        text: location.state?.error,
      });
    }
  }, [location]);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);

    api
      .post("/login", formData)
      .then((response) => {
        // Store token if returned by Laravel
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }

        // Store user if returned
        if (response.data.user) {
          localStorage.setItem(
            "user",
            JSON.stringify(response.data.user)
          );
        }

        Swal.fire({
          icon: "success",
          title: "Login Successful",
          text: "Welcome back!",
        }).then(() => {
          console.log("Navigating to users page");
          navigate("/users");
        });
      })
      .catch((error) => {
        console.error(error);

        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text:
            error.response?.data?.message ||
            "Invalid email or password.",
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="login-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">
          Laravel React App
        </div>

        <div className="navbar-links">
          <Link to="/" className="nav-link">
            Home
          </Link>

          <Link to="/signup" className="signup-btn">
            Sign Up
          </Link>
        </div>
      </nav>
      <div className="login-card">

        <h2>Welcome Back</h2>

        <p className="subtitle">
          Sign in to your account
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Login"}
          </button>
        </form>

        <p className="register-text">
          Forgot your password?{" "}
          <Link to="/forgot-password">Reset It</Link>
        </p>
        <p className="register-text">
          Don&apos;t have an account?{" "}
          <Link to="/signup">Create Account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;