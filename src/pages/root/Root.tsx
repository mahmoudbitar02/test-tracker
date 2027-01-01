import { Button } from "@/components/ui/button";
import { useAuthContext } from "@/context/AuthContext";
import { Outlet, useNavigate } from "react-router-dom";

function Root() {
  const { session, logout } = useAuthContext();
  const navigate = useNavigate();

  async function handleLogout() {
    const { error } = await logout();
    if (error) {
      console.log(error);
    } else {
      navigate("/login");
    }
  }

  function handleLogin() {}

  return (
    <div>
      {session ? (
        <div>
          <Button onClick={handleLogout}>Logout</Button>
          <p>hello {session.user.email}</p>
        </div>
      ) : (
        <div>
          <Button
            onClick={() => {
              navigate("/signup");
            }}
          >
            signup
          </Button>
          <Button
            onClick={() => {
              navigate("/login");
            }}
          >
            login
          </Button>
        </div>
      )}
      <div>
        <Outlet />
      </div>
    </div>
  );
}

export default Root;
