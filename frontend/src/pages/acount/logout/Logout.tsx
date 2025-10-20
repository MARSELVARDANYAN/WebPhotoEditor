import { useNavigate } from "react-router-dom";
export const Logout = () => {
  console.log("logout");
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("id");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return <>{handleLogout()}</>;
};
