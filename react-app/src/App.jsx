import { BrowserRouter, Routes, Route } from "react-router-dom";
import User from "./views/Users/user";
import Home from "./views/Home";
import Add from "./views/Users/Add";
import Edit from "./views/Users/Edit";
import Register from "./views/Auth/Register";
import Login from "./views/Auth/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import ImageUpload from "./views/Users/ImageUpload";
import ForgotPassword from "./views/Auth/ForgotPassword";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/users" element={<ProtectedRoute><User /></ProtectedRoute>} />
        <Route path="/users/add" element={<ProtectedRoute><Add /></ProtectedRoute>} />
        <Route path="/users/edit/:id" element={<ProtectedRoute><Edit /></ProtectedRoute>} />
        <Route path="/users/:id/image-upload" element={<ProtectedRoute><ImageUpload /></ProtectedRoute>} />

        <Route path="/signup" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default App;