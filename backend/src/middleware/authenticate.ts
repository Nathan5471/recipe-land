import jwt from "jsonwebtoken";
import { db } from "../db/db";
import { usersTable } from "../db/schema";
import { eq } from "drizzle-orm";

const authenticate = async (req: any, res: any, next: any) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    console.error("JWT_SECRET is not defined");
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, secret) as { id: number };
    const user = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, decoded.id))
      .execute();
    if (user.length === 0) {
      res.clearCookie("token");
      return res.status(401).json({ message: "Unauthorized" });
    }
    req.user = user[0];
    next();
  } catch (error) {
    console.log("Error during token verification:", error);
    res.clearCookie("token");
    return res.status(401).json({ message: "Unauthorized" });
  }
};

export default authenticate;
