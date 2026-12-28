import express from "express";
import {
  createRecipe,
  updateRecipe,
  getRecentRecipes,
  getPopularRecipes,
  getCreatedRecipes,
  getRecipe,
  searchRecipes,
  deleteRecipe,
} from "../controllers/recipeController";
import authenticate from "../middleware/authenticate";

const router = express.Router();

router.post("/create", authenticate, async (req: any, res: any) => {
  const { title, description, ingredients, instructions } = req.body;

  if (
    !title ||
    typeof title !== "string" ||
    !description ||
    typeof description !== "string" ||
    !instructions ||
    !Array.isArray(instructions) ||
    instructions.some((instruction) => typeof instruction !== "string")
  ) {
    return res
      .status(400)
      .json({ message: "Title, description, and instructions are required" });
  }

  if (
    !Array.isArray(ingredients) ||
    ingredients.some(
      (ingredient) =>
        typeof ingredient !== "object" ||
        !ingredient.name ||
        typeof ingredient.name !== "string" ||
        !ingredient.amount ||
        typeof ingredient.amount !== "number" ||
        !ingredient.unit ||
        typeof ingredient.unit !== "string",
    )
  ) {
    return res.status(400).json({
      message:
        "Ingredients must be an array of objects with name, amount, and unit",
    });
  }

  await createRecipe(req, res);
});

router.post("/update/:id", authenticate, async (req: any, res: any) => {
  const { id } = req.params;
  const { title, description, ingredients, instructions } = req.body;

  if (!id || typeof id !== "string") {
    return res.status(400).json({ message: "Recipe ID is required" });
  }

  if (
    !title ||
    typeof title !== "string" ||
    !description ||
    typeof description !== "string" ||
    !instructions ||
    !Array.isArray(instructions) ||
    instructions.some((instruction) => typeof instruction !== "string")
  ) {
    return res
      .status(400)
      .json({ message: "Title, description, and instructions are required" });
  }

  if (
    !Array.isArray(ingredients) ||
    ingredients.some(
      (ingredient) =>
        typeof ingredient !== "object" ||
        !ingredient.name ||
        typeof ingredient.name !== "string" ||
        !ingredient.amount ||
        typeof ingredient.amount !== "number" ||
        !ingredient.unit ||
        typeof ingredient.unit !== "string",
    )
  ) {
    return res.status(400).json({
      message:
        "Ingredients must be an array of objects with name, amount, and unit",
    });
  }

  await updateRecipe(req, res);
});

router.get("/recent", getRecentRecipes);

router.get("/popular", getPopularRecipes);

router.get("/created", authenticate, getCreatedRecipes);

router.get("/search/:query", async (req: any, res: any) => {
  const { query } = req.params;

  if (!query || !query.trim() || typeof query !== "string") {
    return res.status(400).json({ message: "Search query is required" });
  }

  await searchRecipes(req, res);
});

router.get("/:id", async (req: any, res: any) => {
  const { id } = req.params;

  if (!id || typeof id !== "string") {
    return res.status(400).json({ message: "Recipe ID is required" });
  }

  await getRecipe(req, res);
});

router.delete("/:id", authenticate, async (req: any, res: any) => {
  const { id } = req.params;

  if (!id || typeof id !== "string") {
    return res.status(400).json({ message: "Recipe ID is required" });
  }

  await deleteRecipe(req, res);
});

export default router;
