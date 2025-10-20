import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/acount/login/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import ForgotPassword  from "../pages/acount/forgotPassword/ForgotPassword";
import Register from "../pages/acount/register/Register";
import ResetPassword from "../pages/acount/resetPassword/ResetPassword";
import FacebookSuccess from "../pages/acount/authSocial/FacebookSuccess";
import GoogleSuccess from "../pages/acount/authSocial/GoogleSuccess";
import AppleSuccess from "../pages/acount/authSocial/AppleSuccess";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/logout",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />
  },
  {
    path: "/reset-password",
    element: <ResetPassword />
  },
  {
    path: "/auth/success/facebook",
    element: <FacebookSuccess />
  },
  {
    path: "/auth/success/google",
    element: <GoogleSuccess />,
  },
  {
    path: "auth/success/apple",
    element: <AppleSuccess />,
  }
]);

export default router;
