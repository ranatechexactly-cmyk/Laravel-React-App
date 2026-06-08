import { Navigate } from "react-router-dom";

// eslint-disable-next-line react/prop-types
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  console.log("token", token);

  return token
  ? children
  : (
    <Navigate
      to="/login"
      replace
      state={{
        error: "Please log in first.",
        title: "Login Required",
      }}
    />
  );
};        

export default ProtectedRoute;
