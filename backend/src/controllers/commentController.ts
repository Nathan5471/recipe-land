import { db } from "../db/db";
import { usersTable, recipesTable, commentsTable } from "../db/schema";
import { eq, desc } from "drizzle-orm";

export const createComment = async (req: any, res: any) => {
  const user = req.user;
  const { recipeId, message } = req.body as {
    recipeId: string;
    message: string;
  };

  try {
    const recipe = await db
      .select()
      .from(recipesTable)
      .where(eq(recipesTable.id, parseInt(recipeId)))
      .execute();

    if (recipe.length === 0) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    await db
      .insert(commentsTable)
      .values({ userId: user.id, recipeId: parseInt(recipeId), message });
    return res.status(201).json({ message: "Comment created successfully" });
  } catch (error) {
    console.log("Error creating comment:", error);
    return res.status(500).json({ message: "Failed to create comment" });
  }
};

export const getComments = async (req: any, res: any) => {
  const { recipeId } = req.params as { recipeId: string };

  try {
    const recipe = await db
      .select()
      .from(recipesTable)
      .where(eq(recipesTable.id, parseInt(recipeId)))
      .execute();
    if (recipe.length === 0) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    const comments = await db
      .select()
      .from(commentsTable)
      .where(eq(commentsTable.recipeId, parseInt(recipeId)))
      .orderBy(desc(commentsTable.createdAt))
      .execute();
    const commentsWithUsers = await Promise.all(
      comments.map(async (comment) => {
        const user = await db
          .select()
          .from(usersTable)
          .where(eq(usersTable.id, comment.userId));
        return {
          ...comment,
          user: { id: user[0].id, username: user[0].username },
        };
      }),
    );

    return res.status(200).json(commentsWithUsers);
  } catch (error) {
    console.log("Error getting comments:", error);
    return res.status(500).json({ message: "Failed to get comments" });
  }
};

export const deleteComment = async (req: any, res: any) => {
  const user = req.user;
  const { id } = req.params as { id: string };

  try {
    const comment = await db
      .select()
      .from(commentsTable)
      .where(eq(commentsTable.id, parseInt(id)))
      .execute();

    if (comment.length === 0) {
      return res.status(404).json({ message: "Comment not found" });
    }
    if (comment[0].userId !== user.id) {
      return res
        .status(403)
        .json({ message: "You did not create this comment" });
    }

    await db
      .delete(commentsTable)
      .where(eq(commentsTable.id, parseInt(id)))
      .execute();
    return res.status(200).json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.log("Error deleting comment:", error);
    return res.status(500).json({ message: "Failed to delete comment" });
  }
};
