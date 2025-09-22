export interface User {
  id: string;
  username: string;
  createdAt: Date;
}

export interface Camera {
  id: string;
  name: string;
  rtspUrl: string;
  location?: string;
  isActive: boolean;
  userId: string;
  createdAt: Date;
}

export interface Alert {
  id: string;
  cameraId: string;
  userId: string;
  timestamp: Date;
  confidence?: number;
  imageUrl?: string;
  faces: number;
  camera?: Camera;
}
