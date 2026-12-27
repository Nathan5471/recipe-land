import styles from "./Recipe.module.css";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getRecipe } from "../../utils/RecipeAPIHandler";
import Navbar from "../../components/navbar/Navbar";

interface Recipe {
  id: number;
  title: string;
  description: string;
  ingredients: { name: string; amount: number; unit: string }[];
  instructions: string[];
  createdAt: string;
  updatedAt: string;
  user: { id: number; username: string };
}

export default function Recipe() {
  const { id } = useParams<{ id: string }>();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchRecipe = async () => {
      try {
        if (!id) {
          setError("Recipe ID is missing");
          setLoading(false);
          return;
        }
        const data = await getRecipe(id, controller.signal);
        setRecipe(data);
      } catch (error: any) {
        if (error.message === "Axios request canceled") {
          return;
        }
        setError(error.message || "Failed to fetch recipe");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();

    return () => {
      controller.abort();
    };
  }, [id]);

  if (loading) {
    return (
      <div className={styles.container}>
        <p className={styles.loading}>Loading...</p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className={styles.container}>
        <div className={styles.errorContainer}>
          <h1 className={styles.errorTitle}>An Error Occurred</h1>
          <p className={styles.errorMessage}>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Navbar />
      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>{recipe.title}</h1>
          <p className={styles.description}>{recipe.description}</p>
        </div>
        <div className={styles.recipeInfo}>
          <div className={styles.ingredients}>
            <h2>Ingredients</h2>
            <div className={styles.ingredientList}>
              {recipe.ingredients.map((ingredient, index) => (
                <div key={index} className={styles.ingredient}>
                  <span className={styles.ingredientName}>
                    {ingredient.name}
                  </span>
                  <span className={styles.ingredientAmount}>
                    {ingredient.amount} {ingredient.unit}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.instructions}>
            <h2>Instructions</h2>
            <div className={styles.instructionList}>
              {recipe.instructions.map((instruction, index) => (
                <div key={index} className={styles.instruction}>
                  <span className={styles.instructionNumber}>
                    Step {index + 1})
                  </span>
                  <span className={styles.instructionText}>{instruction}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
