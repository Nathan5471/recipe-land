import styles from "./Home.module.css";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useAuth } from "../../contexts/AuthContext";
import {
  getRecentRecipes,
  getPopularRecipes,
  getCreatedRecipes,
} from "../../utils/RecipeAPIHandler";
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

export default function Home() {
  const { user } = useAuth();
  const [recentRecipes, setRecentRecipes] = useState<Recipe[]>([]);
  const [popularRecipes, setPopularRecipes] = useState<Recipe[]>([]);
  const [createdRecipes, setCreatedRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchRecipes = async () => {
      try {
        const recent = await getRecentRecipes(controller.signal);
        setRecentRecipes(recent);
      } catch (error) {
        toast.error("Failed to fetch recent recipes");
      }
      try {
        const popular = await getPopularRecipes(controller.signal);
        setPopularRecipes(popular);
      } catch (error) {
        toast.error("Failed to fetch popular recipes");
      }
      if (user) {
        try {
          const created = await getCreatedRecipes(controller.signal);
          setCreatedRecipes(created);
        } catch (error) {
          toast.error("Failed to fetch created recipes");
        }
      }
    };
    fetchRecipes();

    return () => {
      controller.abort();
    };
  }, [user]);

  return (
    <div className={styles.container}>
      <Navbar />
    </div>
  );
}
