import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { serve } from "@hono/node-server";
import { WebSocketServer } from "ws";
import { createServer } from "http";

import authRoutes from "./routes/auth.js";
import cameraRoutes from "./routes/camera.js";
import alertRoutes from "./routes/alert.js";
import websocketRoutes from "./routes/websocket.js";
import { authenticate } from "./middleware/auth.js";
import { WebSocketManager } from "./utils/websocket.js";

const app = new Hono();

// Middleware
app.use("*", logger());
app.use(
  "*",
  cors({
    origin: ["http://localhost:3000"],
    credentials: true,
  })
);

// Routes
app.route("/auth", authRoutes);

// Apply authenticate middleware to camera and alert routes
app.use("/cameras/*", authenticate);
app.route("/cameras", cameraRoutes);

app.use("/alerts/*", authenticate);
app.route("/alerts", alertRoutes);

app.route("/ws", websocketRoutes);

// Health check
app.get("/health", (c) => c.json({ status: "OK" }));

const port = 3001;

// Start the HTTP server with Hono
serve(
  {
    fetch: app.fetch,
    port,
  },
  (info) => {
    console.log(`Backend server started on http://localhost:${info.port}`);
  }
);

// Start WebSocket server on a different port
const wsServer = createServer();
const wss = new WebSocketServer({ server: wsServer });
WebSocketManager.getInstance(wss);

const wsPort = 3002;
wsServer.listen(wsPort, () => {
  console.log(`WebSocket server started on port ${wsPort}`);
});
