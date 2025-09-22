import { Hono } from "hono";
import { getAlerts, createAlert } from "../controllers/alert.js";

const alertRoutes = new Hono();

alertRoutes.get("/", getAlerts);
alertRoutes.post("/", createAlert);

export default alertRoutes;
