import { Context } from "hono";
import { prisma } from "../utils/database";

export const getAlerts = async (c: Context) => {
  const user = c.get("user");
  const cameraId = c.req.query("cameraId");
  const page = parseInt(c.req.query("page") || "1");
  const limit = parseInt(c.req.query("limit") || "10");

  const where = cameraId
    ? { userId: user.userId, cameraId }
    : { userId: user.userId };

  const alerts = await prisma.alert.findMany({
    where,
    include: { camera: true },
    orderBy: { timestamp: "desc" },
    skip: (page - 1) * limit,
    take: limit,
  });

  const total = await prisma.alert.count({ where });

  return c.json({
    alerts,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
};

export const createAlert = async (c: Context) => {
  const { cameraId, confidence, imageUrl, faces } = await c.req.json();

  const camera = await prisma.camera.findUnique({
    where: { id: cameraId },
    include: { user: true },
  });

  if (!camera) {
    return c.json({ error: "Camera not found" }, 404);
  }

  const alert = await prisma.alert.create({
    data: {
      cameraId,
      userId: camera.userId,
      confidence,
      imageUrl,
      faces,
    },
    include: { camera: true },
  });

  // Notify frontend via WebSocket
  const { WebSocketManager } = await import("../utils/websocket");
  WebSocketManager.getInstance().broadcastToUser(camera.userId, {
    type: "NEW_ALERT",
    data: alert,
  });

  return c.json(alert);
};
