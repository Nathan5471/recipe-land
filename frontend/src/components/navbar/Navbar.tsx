import styles from "./Navbar.module.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <div className={styles.navbar}>
      <Link to="/" className={styles.logo}>
        RecipeLand
      </Link>
      {user ? (
        <div className={styles.navLinks}>
          <Link to="/create" className={styles.navLink}>
            Create
          </Link>
        </div>
      ) : (
        <div className={styles.navLinks}>
          <Link to="/login" className={styles.navLink}>
            Login
          </Link>
        </div>
      )}
    </div>
  );
}
