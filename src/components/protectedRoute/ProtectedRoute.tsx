import { useAuthContext } from "@/context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const { session } = useAuthContext();

  if (!session?.user) {
    return <Navigate to={"/login"} replace />;
  }
  return (
    <div>
      <div>
        <Outlet />
      </div>
    </div>
  );
}

export default ProtectedRoute;
