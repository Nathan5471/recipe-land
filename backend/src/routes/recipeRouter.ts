import express from "express";
import authenticate from "../middleware/authenticate";

const router = express.Router();

router.post("/create", authenticate, async (req, res) => {
  const { title, description, ingredients, instructions } = req.body;

  if (
    !title ||
    typeof title !== "string" ||
    !description ||
    typeof description !== "string" ||
    !instructions ||
    typeof instructions !== "string"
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
});

router.post("/update/:id", authenticate, async (req, res) => {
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
    typeof instructions !== "string"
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
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;

  if (!id || typeof id !== "string") {
    return res.status(400).json({ message: "Recipe ID is required" });
  }
});

router.delete("/:id", authenticate, async (req, res) => {
  const { id } = req.params;

  if (!id || typeof id !== "string") {
    return res.status(400).json({ message: "Recipe ID is required" });
  }
});

export default router;
