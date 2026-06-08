import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../../services/api";
import "./ImageUpload.css";

function ImageUpload() {
  const { id } = useParams();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(image);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    setError("");

    if (!file) {
      setImage(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      e.target.value = "";
      setImage(null);
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Image size must be less than 2MB.");
      e.target.value = "";
      setImage(null);
      return;
    }

    setImage(file);
  };

  const handleRemove = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }

    setImage(null);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      setError("Please choose an image first.");
      return;
    }

    setLoading(true);
    setError("");

    const data = new FormData();
    data.append("profile_image", image);

    try {
      await api.post(`/users/${id}/profile-image`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      Swal.fire({
        icon: "success",
        title: "Image Uploaded",
        text: "User image uploaded successfully.",
      }).then(() => {
        navigate("/users");
      });
    } catch (uploadError) {
      console.error(uploadError);

      setError(
        uploadError.response?.data?.errors?.image?.[0] ||
          uploadError.response?.data?.message ||
          "Failed to upload image."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="image-upload-page">
      <div className="image-upload-card">
        <div className="image-upload-header">
          <h1>Upload User Image</h1>

          <Link to="/users" className="image-back-btn">
            Back to Users
          </Link>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="image-upload-label">Profile Image</label>

          <div className={preview ? "image-upload-box has-preview" : "image-upload-box"}>
            {preview ? (
              <>
                <img src={preview} alt="Selected preview" className="image-preview" />

                <button
                  type="button"
                  className="image-remove-btn"
                  onClick={handleRemove}
                >
                  Remove
                </button>
              </>
            ) : (
              <button
                type="button"
                className="image-select-btn"
                onClick={() => inputRef.current?.click()}
              >
                Choose Image
              </button>
            )}

            <input
              ref={inputRef}
              type="file"
              name="image"
              accept="image/*"
              className="image-input"
              onChange={handleImageChange}
            />
          </div>

          {error && <small className="image-upload-error">{error}</small>}

          <button type="submit" className="image-submit-btn" disabled={loading}>
            {loading ? "Uploading..." : "Upload Image"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ImageUpload;
