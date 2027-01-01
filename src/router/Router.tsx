import ProtectedRoute from "@/components/protectedRoute/ProtectedRoute";
import DashBoard from "@/pages/dashBoard/DashBoard";
import Login from "@/pages/login/Login";
import Root from "@/pages/root/Root";
import Signup from "@/pages/signup/Signup";

import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "dashBoard",
        element: <DashBoard />,
      },
    ],
  },
]);
