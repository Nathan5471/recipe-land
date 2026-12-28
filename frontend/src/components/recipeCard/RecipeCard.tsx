import styles from "./RecipeCard.module.css";
import { Link } from "react-router-dom";

interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: { name: string; amount: number; unit: string }[];
  instructions: string[];
  createdAt: string;
  updatedAt: string;
  user: { id: number; username: string };
}

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link to={`/recipe/${recipe.id}`} className={styles.card}>
      <h1 className={styles.title}>{recipe.title}</h1>
      <p className={styles.description}>{recipe.description}</p>
      <p className={styles.creator}>By {recipe.user.username}</p>
    </Link>
  );
}
