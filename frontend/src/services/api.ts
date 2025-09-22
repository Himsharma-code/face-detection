import axios from "axios";
import {
  User,
  Camera,
  Alert,
  AlertsResponse,
  LoginRequest,
  AuthResponse,
} from "../types";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials: LoginRequest): Promise<AuthResponse> =>
    api.post("/auth/login", credentials).then((res) => res.data),

  register: (credentials: LoginRequest): Promise<AuthResponse> =>
    api.post("/auth/register", credentials).then((res) => res.data),
};

export const cameraAPI = {
  getCameras: (): Promise<Camera[]> =>
    api.get("/cameras").then((res) => res.data),

  createCamera: (
    camera: Omit<Camera, "id" | "userId" | "createdAt" | "isActive">
  ): Promise<Camera> => api.post("/cameras", camera).then((res) => res.data),

  updateCamera: (id: string, camera: Partial<Camera>): Promise<Camera> =>
    api.put(`/cameras/${id}`, camera).then((res) => res.data),

  deleteCamera: (id: string): Promise<void> => api.delete(`/cameras/${id}`),

  toggleCamera: (id: string, action: "start" | "stop"): Promise<Camera> =>
    api.post(`/cameras/${id}/toggle`, { action }).then((res) => res.data),
};

export const alertAPI = {
  getAlerts: (
    cameraId?: string,
    page = 1,
    limit = 10
  ): Promise<AlertsResponse> => {
    const params = new URLSearchParams();
    if (cameraId) params.append("cameraId", cameraId);
    params.append("page", page.toString());
    params.append("limit", limit.toString());

    return api.get(`/alerts?${params}`).then((res) => res.data);
  },
};

export default api;
