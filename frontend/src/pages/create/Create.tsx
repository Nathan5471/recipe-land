import styles from "./Create.module.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createRecipe } from "../../utils/RecipeAPIHandler";
import Navbar from "../../components/navbar/Navbar";

export default function Create() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState<
    { name: string; amount: number; unit: string }[]
  >([{ name: "", amount: 0, unit: "" }]);
  const [instructions, setInstructions] = useState<string[]>([""]);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await createRecipe(
        title,
        description,
        ingredients,
        instructions,
      );
      const navigate = useNavigate();
      navigate(`/recipe/${response.id}`);
    } catch (error: any) {
      const errorMessage = error.message || "Failed to create recipe";
      setError(errorMessage);
    }
  };

  return (
    <div className={styles.container}>
      <Navbar />
      <form onSubmit={handleSubmit} className={styles.createForm}>
        <h1>Create Recipe</h1>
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
        <button type="submit" className={styles.createButton}>
          Create Recipe
        </button>
      </form>
    </div>
  );
}
