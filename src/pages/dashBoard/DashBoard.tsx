import { Button } from "@/components/ui/button";
import { useAuthContext } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

function DashBoard() {
  const { user, logout } = useAuthContext();
  const navigate = useNavigate();

  async function handleLogout() {
    const { error } = await logout();
    if (error) {
      console.log(error);
    } else {
      navigate("/login");
    }
  }
  return (
    <div>
      <h3>hallo {user?.user_metadata.first_name}</h3>
      <Button onClick={handleLogout}>logout</Button>
    </div>
  );
}

export default DashBoard;
