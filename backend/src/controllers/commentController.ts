import { db } from "../db/db";
import { usersTable, recipesTable, commentsTable } from "../db/schema";
import { eq, desc } from "drizzle-orm";

export const createComment = async (req: any, res: any) => {
  const user = req.user;
  const { recipeId, message } = req.body;

  try {
    const recipe = await db
      .select()
      .from(recipesTable)
      .where(eq(recipesTable.id, recipeId));

    if (recipe.length === 0) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    await db
      .insert(commentsTable)
      .values({ userId: user.id, recipeId, message });
    return res.status(201).json({ message: "Comment created successfully" });
  } catch (error) {
    console.log("Error creating comment:", error);
    return res.status(500).json({ message: "Failed to create comment" });
  }
};
