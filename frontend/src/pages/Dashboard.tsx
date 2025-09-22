import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useCameras } from "../hooks/useCameras";
import { useWebSocket } from "../hooks/useWebSocket";
import { Alert } from "../types";
import CameraGrid from "../components/CameraGrid";
import AlertList from "../components/AlertList";
import AddCameraModal from "../components/AddCameraModal";

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const {
    cameras,
    loading,
    error,
    addCamera,
    updateCamera,
    deleteCamera,
    toggleCamera,
  } = useCameras();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);

  useWebSocket((newAlert: Alert) => {
    setAlerts((prev) => [newAlert, ...prev.slice(0, 9)]); // Keep last 10 alerts
  });

  const handleAddCamera = async (cameraData: {
    name: string;
    rtspUrl: string;
    location?: string;
  }) => {
    try {
      await addCamera(cameraData);
      setShowAddModal(false);
    } catch (err) {
      console.error("Failed to add camera:", err);
    }
  };

  const recentAlerts = alerts.slice(0, 5);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Face Detection Dashboard
              </h1>
              <p className="text-gray-600">Welcome, {user?.username}</p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
              >
                Add Camera
              </button>
              <button
                onClick={logout}
                className="text-gray-600 hover:text-gray-900"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Camera Grid */}
          <div className="lg:col-span-3">
            <CameraGrid
              cameras={cameras}
              onToggleCamera={toggleCamera}
              onUpdateCamera={updateCamera}
              onDeleteCamera={deleteCamera}
            />
          </div>

          {/* Alerts Sidebar */}
          <div className="lg:col-span-1">
            <AlertList alerts={recentAlerts} title="Live Alerts" />
          </div>
        </div>
      </main>

      {/* Add Camera Modal */}
      {showAddModal && (
        <AddCameraModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddCamera}
        />
      )}
    </div>
  );
};

export default Dashboard;
