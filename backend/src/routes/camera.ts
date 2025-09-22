import { Hono } from "hono";
import {
  createCamera,
  getCameras,
  updateCamera,
  deleteCamera,
  toggleCamera,
} from "../controllers/camera";

const cameraRoutes = new Hono();

cameraRoutes.post("/", createCamera);
cameraRoutes.get("/", getCameras);
cameraRoutes.put("/:id", updateCamera);
cameraRoutes.delete("/:id", deleteCamera);
cameraRoutes.post("/:id/toggle", toggleCamera);

export default cameraRoutes;
