import { Context, Next } from "hono";
import { verify } from "jsonwebtoken";

interface AuthPayload {
  userId: string;
  username: string;
}

declare module "hono" {
  interface ContextVariableMap {
    user: AuthPayload;
  }
}

export const authenticate = async (c: Context, next: Next) => {
  const authHeader = c.req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = verify(token, process.env.JWT_SECRET!) as AuthPayload;
    c.set("user", payload);
    await next();
  } catch (error) {
    return c.json({ error: "Invalid token" }, 401);
  }
};
