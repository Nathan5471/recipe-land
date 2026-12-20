import { db } from "../db/db";
import { usersTable } from "../db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";
import generateToken from "../utils/generateToken";

export const signup = async (req: any, res: any) => {
  const { username, password } = req.body as {
    username: string;
    password: string;
  };

  try {
    const existingUser = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.username, username));
    if (existingUser.length > 0) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await db.insert(usersTable).values({
      username,
      password: hashedPassword,
    });

    return res.status(201).json({ message: "Signed up successfully" });
  } catch (error) {
    console.log("Error during signup:", error);
  }
};

export const login = async (req: any, res: any) => {
  const { username, password } = req.body as {
    username: string;
    password: string;
  };

  try {
    const user = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.username, username));
    if (user.length === 0) {
      return res
        .status(400)
        .json({ message: "Username or password is incorrect" });
    }

    const isPasswordValid = await bcrypt.compare(password, user[0].password);
    if (!isPasswordValid) {
      return res
        .status(400)
        .json({ message: "Username or password is incorrect" });
    }

    const token = generateToken(user[0].id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.IS_DEV !== "true",
      sameSite: "strict",
      expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days
    });

    return res.status(200).json({ message: "Logged in successfully" });
  } catch (error) {
    console.log("Error during login:", error);
  }
};

export const updateUsername = async (req: any, res: any) => {
  const { username } = req.body as {
    username: string;
  };

  try {
  } catch (error) {
    console.log("Error during signup:", error);
  }
};

export const updatePassword = async (req: any, res: any) => {
  const { password } = req.body as {
    password: string;
  };

  try {
  } catch (error) {
    console.log("Error during signup:", error);
  }
};
