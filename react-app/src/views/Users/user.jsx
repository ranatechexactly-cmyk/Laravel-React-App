import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import api from "../../services/api";
import "./css/User.css";
import { useNavigate } from "react-router-dom";
import HandleLogout from "../../components/HandleLogout";
import CsvButtonShow from "../../components/CsvButtonShow";

const getProfileImageUrl = (user) => {
  const imagePath = user.profile_image_url || user.profile_image || user.image;

  if (!imagePath) {
    return "";
  }

  if (
    imagePath.startsWith("http://") ||
    imagePath.startsWith("https://") ||
    imagePath.startsWith("data:")
  ) {
    return imagePath;
  }

  if (imagePath.startsWith("/storage")) {
    return `${api.defaults.baseURL}${imagePath}`;
  }

  if (imagePath.startsWith("storage/")) {
    return `${api.defaults.baseURL}/${imagePath}`;
  }

  return `${api.defaults.baseURL}/storage/${imagePath}`;
};

function User() {
  console.log("User component rendered");
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please log in first.");
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    api
      .get("/users")
      .then((response) => {
        setUsers(response.data);
        setFilteredUsers(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  const handleSearch = (value) => {
    setSearch(value);

    const filtered = users.filter(
      (user) =>
        user.name?.toLowerCase().includes(value.toLowerCase()) ||
        user.email?.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredUsers(filtered);
  };

  /** Handle delete user */
    const handleDelete = async (userId) => {
      const result = await Swal.fire({
      title: "Delete User?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    api
      .delete(`/users/${userId}`)
      .then(() => {
        // Update state
        setUsers((prev) => prev.filter((user) => user.id !== userId));
        setFilteredUsers((prev) =>
          prev.filter((user) => user.id !== userId)
        );

        // Success popup
        Swal.fire({
          title: "Deleted!",
          text: "User has been deleted successfully.",
          icon: "success",
          confirmButtonText: "OK",
        });
      })
      .catch((error) => {
        console.error(error);
        alert("Failed to delete user");
      });
  };
  /**  */

  if (loading) {
    return (
      <div className="loading-container">
        <h2>Loading users...</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <nav className="navbar">
        <div className="navbar-logo">Laravel React App</div>
        <HandleLogout />
      </nav>

      {/* Hero Section */}
      <div className="hero">
        <div className="hero-top">
          <div>
            <h1>User Management</h1>
            <p>
              Manage and monitor all registered users in your application.
            </p>
          </div>

          <div className="hero-actions">
            <Link to="/" className="secondary-btn">
              Home
            </Link>

            <Link to="/users/add" className="primary-btn">
              + Add User
            </Link>

            <CsvButtonShow />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats">
        <div className="card">
          <h3>{users.length}</h3>
          <span>Total Users</span>
        </div>

        <div className="card">
          <h3>{users.filter((u) => u.email).length}</h3>
          <span>Email Registered</span>
        </div>

        <div className="card">
          <h3>{filteredUsers.length}</h3>
          <span>Search Results</span>
        </div>
      </div>

      {/* Search */}
      <div className="toolbar">
        <input
          type="text"
          placeholder="🔍 Search users by name or email..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>ID</th>
              <th>Created Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className="user-cell">
                    <div className="avatar">
                      {getProfileImageUrl(user) ? (
                        <img
                          src={getProfileImageUrl(user)}
                          alt={user.name ? `${user.name} profile` : "User profile"}
                        />
                      ) : (
                        user.name?.charAt(0).toUpperCase()
                      )}
                    </div>

                    <div>
                      <div className="name">{user.name}</div>
                    </div>
                  </div>
                </td>

                <td>{user.email}</td>
                <td>#{user.id}</td>

                <td>
                  {user.created_at
                    ? new Date(user.created_at).toLocaleDateString()
                    : "-"}
                </td>

                <td>
                  <div className="action-buttons">
                    <button  
                    onClick={() => navigate(`/users/${user.id}/image-upload`)}
                    className="edit-btn">
                      Image Upload
                    </button>
                   
                    <button 
                    onClick={() => navigate(`/users/edit/${user.id}`)} 
                    className="edit-btn">
                      Edit
                    </button>

                    <button 
                    onClick={() => handleDelete(user.id)} 
                    className="delete-btn">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredUsers.length === 0 && (
          <div className="empty">
            No users found
          </div>
        )}
      </div>
    </div>
  );
}

export default User;