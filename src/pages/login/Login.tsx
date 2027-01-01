import { useAuthContext } from "@/context/AuthContext";
import { useContext } from "react";

function Login() {
  const { login } = useAuthContext();
  return <div>hallo from login</div>;
}

export default Login;
