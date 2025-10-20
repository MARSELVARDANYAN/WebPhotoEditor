import styles from "./header.module.css";
import { useEffect, useState } from "react";
import { getUser } from "../../../../api/user";
import { useNavigate } from "react-router-dom";
export const Header = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const id: string | null = localStorage.getItem("id");
  const [avatar, setAvatar] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    getUser(id)
      .then((response) => {
        setEmail(response.data.email);
        setName(response.data.name);
        setAvatar(response.data.avatar_url);
        console.log("getUser success:");
      })
      .catch((error) => {
        console.log("getUser error:", error);
      });
  }, [id]);

  return (
    <header className={styles.ContainerHeader}>
      <nav className={styles.Navbar}>
        <div>Logo</div>
        <div className={styles.navButtons}>
          <div className={styles.emailContainer}>
            <p className={styles.email}>{email}</p>
          </div>
          <button>
            <img className={styles.profileButton} src={avatar} alt="#" />
            {name}
          </button>
          <button
            className={styles.logoutButton}
            onClick={() => {
              navigate("/logout");
            }}
          >
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
