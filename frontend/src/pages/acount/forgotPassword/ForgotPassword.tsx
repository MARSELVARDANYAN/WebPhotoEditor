import { FaEnvelope, FaArrowLeft, FaPaperPlane } from "react-icons/fa";
import style from "./forgotPassword.module.css";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { forgotPassword } from "../../../api/auth";

export const ForgotPassword = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSendClick = () => {
    if (inputRef.current) {
      const email = inputRef.current.value;
      console.log(email);
      forgotPassword(email)
        .then(() => {
          alert("Reset link sent to your email successfully!");
          navigate("/login")
        })
        .catch((error) => {
          alert("Something went wrong!");
          console.log("forgotPassword error:", error)
        });
    }
  };

  const handleBackClick = () => {
    navigate("/login");
  };

  return (
    <div className={style.page}>
      <div className={style.card}>
        <h1 className={style.title}>Forgot password</h1>
        <p className={style.subtitle}>
          Enter your email to receive a reset link
        </p>

        <div className={style.steps}>
          <button className={`${style.stepBtn} ${style.activeStep}`}>
            1. Request
          </button>
          <button className={style.stepBtn}>2. Reset</button>
        </div>

        <label className={style.label}>Email address</label>
        <div className={style.inputWrapper}>
          <input
            type="email"
            placeholder="you@domain.com"
            className={style.input}
            required
            ref={inputRef}
          />
          <FaEnvelope className={style.inputIcon} />
        </div>

        <p className={style.infoText}>
          We’ll send a one-time link to reset your password. This link expires
          in 30 minutes.
        </p>

        <div className={style.tip}>
          <span className={style.tipIcon}>ℹ️</span>
          <p>Check your spam folder if you don't see the email.</p>
        </div>

        <div className={style.buttons}>
          <button className={style.backBtn} onClick={handleBackClick}>
            <FaArrowLeft /> Back to sign in
          </button>
          <button className={style.sendBtn} onClick={handleSendClick}>
            <FaPaperPlane /> Send reset link
          </button>
        </div>

        <div className={style.footer}>
          <button className={style.linkBtn}>Secure recovery</button>
          <p>
            Remembered it?{" "}
            <button
              className={style.linkBtn}
              onClick={() => navigate("/login")}
            >
              Try signing in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
