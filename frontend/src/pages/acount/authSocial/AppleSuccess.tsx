import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AppleSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const encodedUser = params.get("user");

    if (token && encodedUser) {
      const user = JSON.parse(atob(encodedUser));

      localStorage.setItem("token", token);
      localStorage.setItem("id", user.id);
      localStorage.setItem("name", user.name);
      localStorage.setItem("email", user.email);
      localStorage.setItem("avatar", user.picture);

      navigate("/dashboard", { replace: true });
    }
  }, []);

  return <p>Loading Apple user...</p>;
}
