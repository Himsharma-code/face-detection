import React from "react";
import { Camera } from "../types";
import CameraTile from "./CameraTile";

interface CameraGridProps {
  cameras: Camera[];
  onToggleCamera: (id: string, action: "start" | "stop") => void;
  onUpdateCamera: (id: string, data: Partial<Camera>) => void;
  onDeleteCamera: (id: string) => void;
}

const CameraGrid: React.FC<CameraGridProps> = ({
  cameras,
  onToggleCamera,
  onUpdateCamera,
  onDeleteCamera,
}) => {
  return (
    <div className="grid-responsive">
      {cameras.map((camera) => (
        <CameraTile
          key={camera.id}
          camera={camera}
          onToggle={onToggleCamera}
          onUpdate={onUpdateCamera}
          onDelete={onDeleteCamera}
        />
      ))}
    </div>
  );
};

export default CameraGrid;
