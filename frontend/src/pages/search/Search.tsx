import styles from "./Search.module.css";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { searchRecipes } from "../../utils/RecipeAPIHandler";
import Navbar from "../../components/navbar/Navbar";
import RecipeCard from "../../components/recipeCard/RecipeCard";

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

export default function Search() {
  const { query } = useParams() as { query: string };
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchRecipes = async () => {
      setRecipes([]);
      if (!query) return;
      try {
        const results = await searchRecipes(query, controller.signal);
        setRecipes(results);
      } catch (error) {
        console.error("Error fetching recipes:", error);
      }
    };
    fetchRecipes();

    return () => controller.abort();
  }, [query]);

  return (
    <div className={styles.container}>
      <Navbar />
      <div className={styles.results}>
        {recipes.length === 0 ? (
          <div className={styles.noResults}>
            <p className={styles.noResultsText}>
              No recipes found for "{query}"
            </p>
          </div>
        ) : (
          <div className={styles.recipes}>
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
