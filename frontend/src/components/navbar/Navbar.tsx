import styles from "./Navbar.module.css";
import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

export default function Navbar() {
  const { query } = useParams() as { query?: string };
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState(query ?? "");

  const handleSearch = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate(`/search/${searchQuery}`);
  };

  return (
    <div className={styles.navbar}>
      <Link to="/" className={styles.logo}>
        RecipeLand
      </Link>
      <form onSubmit={handleSearch} className={styles.searchBar}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
          required
        />
        <button type="submit" className={styles.searchButton}>
          Search
        </button>
      </form>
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
