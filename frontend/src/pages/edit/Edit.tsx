import styles from "./Edit.module.css";
import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { getRecipe, updateRecipe } from "../../utils/RecipeAPIHandler";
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

export default function Edit() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [ogTitle, setOgTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState<
    { name: string; amount: number; unit: string }[]
  >([{ name: "", amount: 0, unit: "" }]);
  const [instructions, setInstructions] = useState<string[]>([""]);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchRecipe = async () => {
      if (!id?.trim()) {
        setError("Recipe ID is required");
        return;
      }

      setError("");

      try {
        const recipe = (await getRecipe(id, controller.signal)) as Recipe;
        if (recipe.user.id !== user?.id) {
          navigate(`/recipe/${id}`);
          return;
        }
        setTitle(recipe.title);
        setOgTitle(recipe.title);
        setDescription(recipe.description);
        setIngredients(recipe.ingredients);
        setInstructions(recipe.instructions);
      } catch (error: any) {
        console.log(error);
        if (error === "Axios request cancelled") {
          return;
        }
        const errorMessage = error.message || "Failed to fetch recipe";
        setError(errorMessage);
      }
    };

    fetchRecipe();

    return () => {
      controller.abort();
    };
  }, [id, user, navigate]);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!id) {
      return;
    }

    try {
      await updateRecipe(id, title, description, ingredients, instructions);
      navigate(`/recipe/${id}`);
    } catch (error: any) {
      const errorMessage = error.message || "Failed to create recipe";
      setError(errorMessage);
    }
  };

  if (error === "Recipe ID is required") {
    return (
      <div className={styles.container}>
        <Navbar />
        <div className={styles.errorContainer}>
          <div className={styles.errorBox}>
            <h1>Recipe ID is required</h1>
            <Link to="/" className={styles.errorLink}>
              Go to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (error === "Recipe not found") {
    return (
      <div className={styles.container}>
        <Navbar />
        <div className={styles.errorContainer}>
          <div className={styles.errorBox}>
            <h1>Recipe not found</h1>
            <Link to="/" className={styles.errorLink}>
              Go to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Navbar />
      <form onSubmit={handleSubmit} className={styles.createForm}>
        <h1>Edit "{ogTitle}"</h1>
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <h2>Ingredients (Name | Amount | Unit)</h2>
        <div className={styles.ingredients}>
          {ingredients.map((ingredient, index) => (
            <div key={index} className={styles.ingredient}>
              <input
                type="text"
                placeholder="Name"
                value={ingredient.name}
                onChange={(e) => {
                  const newIngredients = [...ingredients];
                  newIngredients[index].name = e.target.value;
                  setIngredients(newIngredients);
                }}
                className={styles.ingredientName}
                required
              />
              <input
                type="number"
                placeholder="Amount"
                value={ingredient.amount}
                onChange={(e) => {
                  const newIngredients = [...ingredients];
                  newIngredients[index].amount = Number(e.target.value);
                  setIngredients(newIngredients);
                }}
                className={styles.ingredientAmount}
                required
              />
              <input
                type="text"
                placeholder="Unit"
                value={ingredient.unit}
                onChange={(e) => {
                  const newIngredients = [...ingredients];
                  newIngredients[index].unit = e.target.value;
                  setIngredients(newIngredients);
                }}
                className={styles.ingredientUnit}
                required
              />
              <button
                type="button"
                onClick={() => {
                  const newIngredients = [...ingredients];
                  newIngredients.splice(index, 1);
                  setIngredients(newIngredients);
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            setIngredients([...ingredients, { name: "", amount: 0, unit: "" }])
          }
        >
          Add Ingredient
        </button>
        <h2>Instructions</h2>
        <div className={styles.instructions}>
          {instructions.map((instruction, index) => (
            <div key={index} className={styles.instruction}>
              <textarea
                placeholder={`Step ${index + 1}`}
                value={instruction}
                onChange={(e) => {
                  const newInstructions = [...instructions];
                  newInstructions[index] = e.target.value;
                  setInstructions(newInstructions);
                }}
                required
              />
              <button
                type="button"
                onClick={() => {
                  const newInstructions = [...instructions];
                  newInstructions.splice(index, 1);
                  setInstructions(newInstructions);
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setInstructions([...instructions, ""])}
        >
          Add Instruction
        </button>
        {error && <p className="error">{error}</p>}
        <div className={styles.buttonContainer}>
          <button type="submit" className={styles.createButton}>
            Update Recipe
          </button>
          <Link to={`/recipe/${id}`} className={styles.cancelButton}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
