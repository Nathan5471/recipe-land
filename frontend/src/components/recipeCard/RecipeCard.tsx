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
    <Link to={`/recipe/${recipe.id}`}>
      <h1>{recipe.title}</h1>
      <p>{recipe.description}</p>
      <p>By {recipe.user.username}</p>
    </Link>
  );
}
