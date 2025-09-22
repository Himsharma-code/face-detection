import { Hono } from "hono";

const websocketRoutes = new Hono();

websocketRoutes.get("/", (c) => {
  return c.text("WebSocket endpoint");
});

export default websocketRoutes;
