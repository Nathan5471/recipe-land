import { Router } from "express";
import {
  createComment,
  getComments,
  deleteComment,
} from "../controllers/commentController";
import authenticate from "../middleware/authenticate";

const router = Router();

router.post("/", authenticate, async (req: any, res: any) => {
  const { recipeId, message } = req.body;

  if (
    !recipeId ||
    typeof recipeId !== "string" ||
    !message ||
    typeof message !== "string"
  ) {
    return res
      .status(400)
      .json({ message: "Recipe ID and message are required" });
  }

  await createComment(req, res);
});

router.get("/:recipeId", async (req: any, res: any) => {
  const { recipeId } = req.params;

  if (!recipeId || typeof recipeId !== "string") {
    return res.status(400).json({ message: "Recipe ID is required" });
  }

  await getComments(req, res);
});

router.delete("/:id", authenticate, async (req: any, res: any) => {
  const { id } = req.params;

  if (!id || typeof id !== "string") {
    return res.status(400).json({ message: "Comment ID is required" });
  }

  await deleteComment(req, res);
});

export default router;
