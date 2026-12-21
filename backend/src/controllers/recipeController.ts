import { db } from "../db/db";
import { usersTable, recipesTable } from "../db/schema";
import { eq } from "drizzle-orm";

export const createRecipe = async (req: any, res: any) => {
  const user = req.user;
  const { title, description, ingredients, instructions } = req.body as {
    title: string;
    description: string;
    ingredients: { name: string; amount: number; unit: string }[];
    instructions: string[];
  };

  try {
    const newRecipe = await db
      .insert(recipesTable)
      .values({
        userId: user.id,
        title,
        description,
        ingredients,
        instructions,
      })
      .returning({ id: recipesTable.id });

    return res
      .status(201)
      .json({ id: newRecipe[0].id, message: "Recipe created successfully" });
  } catch (error) {
    console.log("Error creating recipe:", error);
    return res.status(500).json({ message: "Failed to creating recipe" });
  }
};

export const updateRecipe = async (req: any, res: any) => {
  const user = req.user;
  const { id } = req.params as { id: string };
  const { title, description, ingredients, instructions } = req.body as {
    title: string;
    description: string;
    ingredients: { name: string; amount: number; unit: string }[];
    instructions: string[];
  };

  try {
    const recipe = await db
      .select()
      .from(recipesTable)
      .where(eq(recipesTable.id, Number(id)))
      .execute();

    if (recipe.length === 0) {
      return res.status(404).json({ message: "Recipe not found" });
    }
    if (recipe[0].userId !== user.id) {
      return res
        .status(403)
        .json({ message: "You are not the owner of this recipe" });
    }

    await db
      .update(recipesTable)
      .set({
        title,
        description,
        ingredients,
        instructions,
        updatedAt: new Date(),
      })
      .where(eq(recipesTable.id, Number(id)))
      .execute();
    return res.status(200).json({ message: "Recipe updated successfully" });
  } catch (error) {
    console.log("Error updating recipe:", error);
    return res.status(500).json({ message: "Failed to update recipe" });
  }
};

export const getRecipe = async (req: any, res: any) => {
  const { id } = req.params as { id: string };

  try {
    const recipe = await db
      .select()
      .from(recipesTable)
      .where(eq(recipesTable.id, Number(id)))
      .execute();

    if (recipe.length === 0) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    const user = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, recipe[0].userId))
      .execute();
    if (user.length === 0) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    const recipeWithUser = {
      ...recipe[0],
      user: {
        id: user[0].id,
        username: user[0].username,
      },
    };
    return res.status(200).json(recipeWithUser);
  } catch (error) {
    console.log("Error fetching recipe:", error);
    return res.status(500).json({ message: "Failed to fetch recipe" });
  }
};

export const deleteRecipe = async (req: any, res: any) => {
  const user = req.user;
  const { id } = req.params as { id: string };

  try {
    const recipe = await db
      .select()
      .from(recipesTable)
      .where(eq(recipesTable.id, Number(id)))
      .execute();

    if (recipe.length === 0) {
      return res.status(404).json({ message: "Recipe not found" });
    }
    if (recipe[0].userId !== user.id) {
      return res
        .status(403)
        .json({ message: "You are not the owner of this recipe" });
    }

    await db
      .delete(recipesTable)
      .where(eq(recipesTable.id, Number(id)))
      .execute();
    return res.status(200).json({ message: "Recipe deleted successfully" });
  } catch (error) {
    console.log("Error deleting recipe:", error);
    return res.status(500).json({ message: "Failed to delete recipe" });
  }
};
