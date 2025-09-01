import { getItem } from "../utils/auth";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = getItem("token");
  const role = getItem("role");
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  // If allowedRoles is specified, check if user has required role
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

export default ProtectedRoute;