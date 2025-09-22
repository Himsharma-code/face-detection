import { useState, useEffect } from "react";
import { Camera } from "../types";
import { cameraAPI } from "../services/api";

export const useCameras = () => {
  const [cameras, setCameras] = useState<Camera[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCameras = async () => {
    try {
      setLoading(true);
      const data = await cameraAPI.getCameras();
      setCameras(data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch cameras");
      console.error("Error fetching cameras:", err);
    } finally {
      setLoading(false);
    }
  };

  const addCamera = async (
    cameraData: Omit<Camera, "id" | "userId" | "createdAt" | "isActive">
  ) => {
    try {
      const newCamera = await cameraAPI.createCamera(cameraData);
      setCameras((prev) => [...prev, newCamera]);
      return newCamera;
    } catch (err) {
      setError("Failed to add camera");
      throw err;
    }
  };

  const updateCamera = async (id: string, cameraData: Partial<Camera>) => {
    try {
      const updatedCamera = await cameraAPI.updateCamera(id, cameraData);
      setCameras((prev) =>
        prev.map((cam) => (cam.id === id ? updatedCamera : cam))
      );
      return updatedCamera;
    } catch (err) {
      setError("Failed to update camera");
      throw err;
    }
  };

  const deleteCamera = async (id: string) => {
    try {
      await cameraAPI.deleteCamera(id);
      setCameras((prev) => prev.filter((cam) => cam.id !== id));
    } catch (err) {
      setError("Failed to delete camera");
      throw err;
    }
  };

  const toggleCamera = async (id: string, action: "start" | "stop") => {
    try {
      const updatedCamera = await cameraAPI.toggleCamera(id, action);
      setCameras((prev) =>
        prev.map((cam) => (cam.id === id ? updatedCamera : cam))
      );
      return updatedCamera;
    } catch (err) {
      setError("Failed to toggle camera");
      throw err;
    }
  };

  useEffect(() => {
    fetchCameras();
  }, []);

  return {
    cameras,
    loading,
    error,
    refetch: fetchCameras,
    addCamera,
    updateCamera,
    deleteCamera,
    toggleCamera,
  };
};
