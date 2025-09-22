export interface User {
  id: string;
  username: string;
}

export interface Camera {
  id: string;
  name: string;
  rtspUrl: string;
  location?: string;
  isActive: boolean;
  userId: string;
  createdAt: string;
}

export interface Alert {
  id: string;
  cameraId: string;
  userId: string;
  timestamp: string;
  confidence?: number;
  imageUrl?: string;
  faces: number;
  camera?: Camera;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface AlertsResponse {
  alerts: Alert[];
  pagination: Pagination;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
