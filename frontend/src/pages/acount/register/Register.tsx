import { Link } from "react-router-dom";
import style from "./register.module.css";
import { useForm } from "react-hook-form";
import { registeration } from "../../../api/auth";
import { useNavigate } from "react-router-dom";
export const Register = () => {
  type RegisterFormValues = {
    email: string;
    name: string;
    password: string;
    confirmPassword: string;
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<RegisterFormValues>();

  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    try {
      const response = await registeration(data);
      localStorage.setItem("id", response.data.user._id);
      localStorage.setItem("token", response.data.token);
      console.log(response.data.user._id);
      navigate("/dashboard");
    } catch (error) {
      console.log("Registration error:", error);
      console.log(error);
    }
  };

  const password = watch("password");

  return (
    <div className={style.registerPage}>
      <div className={style.header}>
        <h2>Create your account</h2>
        <p>Enter your details to get started</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className={style.registerForm}>
        <div>
          <input
            className={style.input}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            })}
            type="email"
            placeholder="Email"
          />
          {errors.email && (
            <p className={style.error}>{errors.email.message}</p>
          )}
        </div>

        <div>
          <input
            className={style.input}
            {...register("name", { required: "Full name is required" })}
            type="text"
            placeholder="Full name"
          />
          {errors.name && <p className={style.error}>{errors.name.message}</p>}
        </div>

        <div>
          <input
            className={style.input}
            {...register("password", {
              required: "Password is required",
              // minLength: {
              //   message: "Password must be at least 8 characters",
              //   value: 8,
              // },
              // pattern: {
              //   value:
              //     /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
              //   message: "Password must meet the specified pattern",
              // },
            })}
            // type="password"
            placeholder="Password"
          />
          {errors.password && (
            <p className={style.error}>{errors.password.message}</p>
          )}
        </div>

        <div>
          <input
            className={style.input}
            {...register("confirmPassword", {
              required: "Please confirm password",
              validate: (value) =>
                value === password || "Passwords do not match",
            })}
            // type="password"
            placeholder="Confirm password"
          />
          {errors.confirmPassword && (
            <p className={style.error}>{errors.confirmPassword.message}</p>
          )}
        </div>

        <button className={style.createAccountBtn} type="submit">
          Create account
        </button>
      </form>
      <div className={style.footer}>
        <p>
          Already have an account?{" "}
          <Link to="/login" className={style.forgotPassword}>
            {" "}
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
