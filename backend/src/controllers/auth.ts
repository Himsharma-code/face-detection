import { Context } from "hono";
import jwt from "jsonwebtoken";
import * as bcrypt from "bcryptjs";
import { z } from "zod";
import { zValidator } from "@hono/zod-validator";
import { prisma } from "../utils/database";

const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

const registerSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
});

export const login = zValidator(
  "json",
  loginSchema,
  async (result, c: Context) => {
    if (!result.success) {
      return c.json({ error: "Invalid input" }, 400);
    }

    const { username, password } = result.data;

    const user = await prisma.user.findUnique({
      where: { username },
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return c.json({ error: "Invalid credentials" }, 401);
    }

    const token = jwt.sign(
      { userId: user.id, username: user.username },
      process.env.JWT_SECRET!,
      { expiresIn: "24h" }
    );

    return c.json({ token, user: { id: user.id, username: user.username } });
  }
);

export const register = zValidator(
  "json",
  registerSchema,
  async (result, c: Context) => {
    if (!result.success) {
      return c.json({ error: "Invalid input" }, 400);
    }

    const { username, password } = result.data;

    const existingUser = await prisma.user.findUnique({
      where: { username },
    });

    if (existingUser) {
      return c.json({ error: "Username already exists" }, 400);
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPassword,
      },
    });

    const token = jwt.sign(
      { userId: user.id, username: user.username },
      process.env.JWT_SECRET!,
      { expiresIn: "24h" }
    );

    return c.json({ token, user: { id: user.id, username: user.username } });
  }
);
