import express from "express";
import {
  signup,
  login,
  updateUsername,
  updatePassword,
} from "../controllers/authController";
import authenticate from "../middleware/authenticate";

const router = express.Router();

router.post("/signup", async (req: any, res: any) => {
  const { username, password } = req.body;

  if (
    !username ||
    typeof username !== "string" ||
    !password ||
    typeof password !== "string"
  ) {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }

  await signup(req, res);
});

router.post("/login", async (req: any, res: any) => {
  const { username, password } = req.body;

  if (
    !username ||
    typeof username !== "string" ||
    !password ||
    typeof password !== "string"
  ) {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }

  await login(req, res);
});

router.post("/update/username", authenticate, async (req: any, res: any) => {
  const { username } = req.body;

  if (!username || typeof username !== "string") {
    return res.status(400).json({ message: "Username is required" });
  }

  await updateUsername(req, res);
});

router.post("/update/password", authenticate, async (req: any, res: any) => {
  const { password } = req.body;

  if (!password || typeof password !== "string") {
    return res.status(400).json({ message: "Password is required" });
  }

  await updatePassword(req, res);
});

router.post("/logout", (req: any, res: any) => {
  res.clearCookie("token");
  return res.status(200).json({ message: "Logged out successfully" });
});

router.get("/me", authenticate, (req: any, res: any) => {
  const user = req.user as { id: number; username: string; password: string };
  return res.status(200).json({ id: user.id, username: user.username });
});

export default router;
