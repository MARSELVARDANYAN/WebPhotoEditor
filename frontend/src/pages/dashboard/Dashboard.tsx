
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import styles from "./dashboard.module.css";
import Main from "./components/main/Main";
export const Dashboard = () => {
  
  return (
    <div className={styles.ContainerDashboard}>
      <Header />
      <div className={styles.content}>
        <Main />
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;
