import { Link } from "react-router-dom";
import { FaGoogle, FaFacebook, FaApple } from "react-icons/fa";
import style from "./login.module.css";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { login } from "../../../api/auth";

export const Login = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (e: any) => {
    try {
      const response = await login(e);
      const token = response.data.token;
      const id = response.data.user._id;
      localStorage.setItem("id", id);
      localStorage.setItem("token", token);
      navigate("/dashboard");
    } catch (error) {
      console.log("Login error:", error);
    }
  };

  const handleFacebook = () => {
    const clientId = import.meta.env.VITE_FACEBOOK_APP_ID;
    const redirectUri = encodeURIComponent(
      "http://localhost:3001/api/auth/facebook/callback"
    );
    window.location.href = `https://www.facebook.com/v24.0/dialog/oauth?client_id=${clientId}&redirect_uri=${redirectUri}&scope=email,public_profile`;
  };

  const handleGoogle = () => {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const redirectUri = encodeURIComponent("http://localhost:3001/api/auth/google/callback");

  window.location.href =
    `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=openid%20email%20profile`;
};


  const handleApple = () => {
    console.log("apple");
  window.location.href = "http://localhost:3001/api/auth/apple/callback";
};


  return (
    <div className={style.loginPage}>
      <div className={style.header}>
        <h1>Sign in to PixelLite</h1>
      </div>
      <div className={style.socialLogin}>
        <button className={style.socialBtn} onClick={handleFacebook}>
          <FaFacebook />
          Facebook
        </button>
        <button className={style.socialBtn} onClick={handleGoogle}>
          <FaGoogle />
          Google
        </button>
        <button className={style.socialBtn} onClick={handleApple}>
          <FaApple />
          Apple
        </button>
      </div>

      <form className={style.form} onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input
            className={style.input}
            type="text"
            {...register("email", { required: true })}
            placeholder="Email"
          />
        </div>
        <div>
          <input
            className={style.input}
            {...register("password", { required: true })}
            type="password"
            placeholder="Password"
          />
        </div>
        <button className={style.loginBtn}>Signin</button>
      </form>
      <div className={style.footer}>
        <Link className={style.forgotPassword} to={"/forgot-password"}>
          Forgot Password?
        </Link>
        <button
          className={style.createAccountBtn}
          onClick={() => navigate("/register")}
        >
          Create account
        </button>
      </div>
    </div>
  );
};

export default Login;
