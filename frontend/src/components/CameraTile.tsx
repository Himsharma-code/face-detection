import React, { useState } from "react";
import { Camera } from "../types";

interface CameraTileProps {
  camera: Camera;
  onToggle: (id: string, action: "start" | "stop") => void;
  onUpdate: (id: string, data: Partial<Camera>) => void;
  onDelete: (id: string) => void;
}

const CameraTile: React.FC<CameraTileProps> = ({
  camera,
  onToggle,
  onUpdate,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: camera.name,
    location: camera.location || "",
  });

  const handleSave = () => {
    onUpdate(camera.id, editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: camera.name,
      location: camera.location || "",
    });
    setIsEditing(false);
  };

  const streamUrl = `http://localhost:8189/${camera.id}`;

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      {isEditing ? (
        <div className="space-y-3">
          <input
            type="text"
            value={editData.name}
            onChange={(e) =>
              setEditData((prev) => ({ ...prev, name: e.target.value }))
            }
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
          <input
            type="text"
            value={editData.location}
            onChange={(e) =>
              setEditData((prev) => ({ ...prev, location: e.target.value }))
            }
            className="w-full px-3 py-2 border border-gray-300 rounded"
            placeholder="Location"
          />
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-gray-600 text-white py-2 px-4 rounded hover:bg-gray-700"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-lg font-semibold">{camera.name}</h3>
              {camera.location && (
                <p className="text-gray-600 text-sm">{camera.location}</p>
              )}
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setIsEditing(true)}
                className="text-blue-600 hover:text-blue-800"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(camera.id)}
                className="text-red-600 hover:text-red-800"
              >
                Delete
              </button>
            </div>
          </div>

          <div className="video-container mb-3">
            {camera.isActive ? (
              <video
                autoPlay
                muted
                playsInline
                controls
                src={streamUrl}
                className="w-full h-full"
              />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500">Stream offline</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center">
            <span
              className={`px-2 py-1 rounded text-sm ${
                camera.isActive
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {camera.isActive ? "Active" : "Inactive"}
            </span>
            <button
              onClick={() =>
                onToggle(camera.id, camera.isActive ? "stop" : "start")
              }
              className={`px-4 py-2 rounded text-white ${
                camera.isActive
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {camera.isActive ? "Stop" : "Start"}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CameraTile;
