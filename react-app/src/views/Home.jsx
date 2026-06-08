import { Link } from "react-router-dom";
import api from "../services/api";
import "./Home.css";

function Home() {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    api.get("/logout").then(() => {
      window.location.href = "/login";
      localStorage.removeItem("token");
    }).catch((error) => {
      console.error(error);
    });
  };

  return (
    <div className="home-page">

      {/* Navbar */}
      <nav className="navbar">
      <div className="navbar-logo">
        Laravel React App
      </div>

      <div className="navbar-links">
        {token ? (
          <Link className="nav-link" onClick={handleLogout}>
              Logout
          </Link>
        ) : (
          <>
            <Link to="/login" className="nav-link">
              Login
            </Link>

            <Link to="/signup" className="signup-btn">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Laravel + React Dashboard</h1>

          <p>
            Manage users, monitor activity, and build modern web applications
            with Laravel APIs and React frontend.
          </p>

          <div className="hero-buttons">
            <Link to="/users" className="primary-btn">
              View Users
            </Link>

            <button className="secondary-btn">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="features-section">
        <div className="feature-card">
          <div className="icon">👥</div>

          <h3>User Management</h3>

          <p>
            View and manage all registered users through a modern interface.
          </p>

          <Link to="/users" className="card-link">
            Open Users →
          </Link>
        </div>

        <div className="feature-card">
          <div className="icon">📊</div>

          <h3>Analytics</h3>

          <p>
            Track application performance and user activity in real-time.
          </p>
        </div>

        <div className="feature-card">
          <div className="icon">⚡</div>

          <h3>Fast API</h3>

          <p>
            Powered by Laravel REST APIs and React frontend architecture.
          </p>
        </div>
      </div>

      {/* Info Section */}
      <div className="info-section">
        <div className="info-card">
          <h2>Getting Started</h2>

          <p>
            Navigate to the Users page to view data fetched directly from your
            Laravel backend using Axios.
          </p>

          <Link to="/users" className="primary-btn">
            Go to Users
          </Link>
        </div>
      </div>

    </div>
  );
}

export default Home;