import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../../services/api"; // your axios instance
import "./css/Edit.css";

function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [loading, setLoading] = useState(true);

  // Fetch user details
  useEffect(() => {
    api
      .get(`/users/${id}`)
      .then((response) => {
        setFormData({
          name: response.data.name,
          email: response.data.email,
        });
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);

        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to load user details.",
        });
      });
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    api
      .put(`/users/${id}`, formData)
      .then((response) => {
        Swal.fire({
          icon: "success",
          title: "Updated!",
          text: response.data.message || "User updated successfully.",
        }).then(() => {
          navigate("/users");
        });
      })
      .catch((error) => {
        console.error(error);

        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to update user.",
        });
      });
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="edit-user-container">
    <button
        className="back-btn"
        onClick={() => navigate("/users")}
    >
        ← Back
    </button>

    <h2>Edit User</h2>

    <form onSubmit={handleSubmit}>
        <div>
        <label>Name</label>
        <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
        />
        </div>

        <div>
        <label>Email</label>
        <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
        />
        </div>

        <div className="form-actions">
        <button type="submit" className="save-btn">
            Update User
        </button>
        </div>
    </form>
    </div>
  );
}

export default Edit;



