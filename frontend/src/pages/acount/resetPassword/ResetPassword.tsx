import { Link } from "react-router-dom";
import style from "./resetPassword.module.css";
import { useState } from "react";
import { FaArrowLeft, FaEye, FaEyeSlash, FaLock } from "react-icons/fa6";
import { FaShieldAlt, FaSync } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";
import { resetPasswordData } from "../../../api/auth";
export const ResetPassword = () => {
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const {
    register,
    handleSubmit,
    // formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const search = useLocation().search;
  const token: string | null = new URLSearchParams(search).get("token");

  const onSubmit = async (data: any) => {
    console.log(token)
    try {
      const response = await resetPasswordData(
        { 
          newPassword: data.password, 
          confirmPassword: data.confirmPassword 
        },
        token
      );
      alert("Password reset successfully!");
      navigate("/login");
    } catch (error: any) {
      console.log("resetPassword error:", error);
      alert(error.response?.data?.message || "Reset failed");
    }
  };

  return (
    <div className={style.resetPasswordPage}>
      <div className={style.card}>
        <div className={style.header}>
          <h1 className={style.title}>Reset password</h1>
          <p className={style.subtitle}>
            Create a new password to secure your account
          </p>
        </div>

        <div className={style.steps}>
          <button className={`${style.stepBtn} ${style.activeStep}`}>
            1. Request
          </button>
          <button className={style.stepBtn}>2. Reset</button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={style.inputWrapper}>
            <FaLock className={style.icon} />
            <input
              type={showPassword1 ? "text" : "password"}
              placeholder="New password"
              {...register("password", {
                required: "Password is required",
                // minLength: {
                //   value: 8,
                //   message: "Password must be at least 8 characters",
                // },
              })}
              className={style.input}
            />
            <button
              type="button"
              className={style.eyeBtn}
              onClick={() => setShowPassword1((v) => !v)}
            >
              {showPassword1 ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <div className={style.inputWrapper}>
            <FaLock className={style.icon} />
            <input
              type={showPassword2 ? "text" : "password"}
              placeholder="Confirm new password"
              className={style.input}
            />
            <button
              type="button"
              className={style.eyeBtn}
              onClick={() => setShowPassword2((v) => !v)}
            >
              {showPassword2 ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <div>
            <p className={style.infoText}>
              Use at least 8 characters, including uppercase, lowercase letters,
              numbers & symbols
            </p>

            <div className={style.tip}>
              <div className="relative w-12 h-12">
                <FaShieldAlt className="w-full h-full text-gray-800" />{" "}
              </div>
              <p className={style.tipText}>
                Passwords match. You can proceed to update.
              </p>
            </div>
          </div>

          <div className={style.buttons}>
            <button
              className={style.backBtn}
              onClick={() => navigate("/login")}
            >
              <FaArrowLeft />
              Back
            </button>
            <button className={style.sendBtn}>
              <FaSync className="w-5 h-5" />
              Update password
            </button>
          </div>
        </form>
        <div className={style.footer}>
          <p className={style.secureReset}>Secure reset</p>
          <p>
            Remembered it?{" "}
            <Link to="/login" className={style.linkBtn}>
              Try signing in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
