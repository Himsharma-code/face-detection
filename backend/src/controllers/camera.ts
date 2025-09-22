import { Context } from "hono";
import { z } from "zod";
import { zValidator } from "@hono/zod-validator";
import { prisma } from "../utils/database";

const cameraSchema = z.object({
  name: z.string().min(1),
  rtspUrl: z.string().url(),
  location: z.string().optional(),
});

export const createCamera = zValidator(
  "json",
  cameraSchema,
  async (result, c: Context) => {
    if (!result.success) {
      return c.json({ error: "Invalid input" }, 400);
    }

    const user = c.get("user");
    const { name, rtspUrl, location } = result.data;

    const camera = await prisma.camera.create({
      data: {
        name,
        rtspUrl,
        location,
        userId: user.userId,
      },
    });

    return c.json(camera);
  }
);

export const getCameras = async (c: Context) => {
  const user = c.get("user");

  const cameras = await prisma.camera.findMany({
    where: { userId: user.userId },
    orderBy: { createdAt: "desc" },
  });

  return c.json(cameras);
};

export const updateCamera = zValidator(
  "json",
  cameraSchema.partial(),
  async (result, c: Context) => {
    if (!result.success) {
      return c.json({ error: "Invalid input" }, 400);
    }

    const user = c.get("user");
    const cameraId = c.req.param("id");

    const camera = await prisma.camera.findFirst({
      where: { id: cameraId, userId: user.userId },
    });

    if (!camera) {
      return c.json({ error: "Camera not found" }, 404);
    }

    const updatedCamera = await prisma.camera.update({
      where: { id: cameraId },
      data: result.data,
    });

    return c.json(updatedCamera);
  }
);

export const deleteCamera = async (c: Context) => {
  const user = c.get("user");
  const cameraId = c.req.param("id");

  const camera = await prisma.camera.findFirst({
    where: { id: cameraId, userId: user.userId },
  });

  if (!camera) {
    return c.json({ error: "Camera not found" }, 404);
  }

  await prisma.camera.delete({
    where: { id: cameraId },
  });

  return c.json({ message: "Camera deleted" });
};

export const toggleCamera = async (c: Context) => {
  const user = c.get("user");
  const cameraId = c.req.param("id");
  const { action } = await c.req.json();

  const camera = await prisma.camera.findFirst({
    where: { id: cameraId, userId: user.userId },
  });

  if (!camera) {
    return c.json({ error: "Camera not found" }, 404);
  }

  const updatedCamera = await prisma.camera.update({
    where: { id: cameraId },
    data: { isActive: action === "start" },
  });

  // Notify worker about camera state change
  // This would typically go through a message queue in production

  return c.json(updatedCamera);
};
