import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const ProtectedRoute = ({ roles, children }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/" />;
  }

  if (roles && !roles.includes(user.role)) {
    return (
      <div className="h-screen flex items-center justify-center text-xl text-red-600">
        🚫 Unauthorized Access
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
