import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function FacebookSuccess() {
  const navigate = useNavigate();


  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const userId = params.get("id");
    if (token && userId) {
      localStorage.setItem("token", token);
      localStorage.setItem("id", userId);
      navigate("/dashboard");
    }
  }, []);

  return <p>Loading...</p>;
}
