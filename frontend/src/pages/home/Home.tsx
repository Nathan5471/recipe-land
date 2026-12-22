import styles from "./Home.module.css";
import Navbar from "../../components/navbar/Navbar";

export default function Home() {
  return (
    <div className={styles.container}>
      <Navbar />
    </div>
  );
}
