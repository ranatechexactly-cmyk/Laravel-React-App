import { Link } from "react-router-dom";
import api from "../services/api";

function HandleLogout() {
  const token = localStorage.getItem("token");

  const handleLogout = async () => {
    try {
      await api.get("/logout");
    } catch (error) {
      console.error(error);
    } finally {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
  };

  return (
    <div className="navbar-links">
      {token ? (
        <button type="button" className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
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
  );
}

export default HandleLogout;