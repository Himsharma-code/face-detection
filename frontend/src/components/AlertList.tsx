import React from "react";
import { Alert } from "../types";

interface AlertListProps {
  alerts: Alert[];
  title?: string;
}

const AlertList: React.FC<AlertListProps> = ({
  alerts,
  title = "Recent Alerts",
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold mb-3">{title}</h3>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {alerts.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No alerts</p>
        ) : (
          alerts.map((alert) => (
            <div key={alert.id} className="alert-item">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium">{alert.faces} face(s) detected</p>
                  <p className="text-sm text-gray-600">
                    {alert.camera?.name} •{" "}
                    {new Date(alert.timestamp).toLocaleString()}
                  </p>
                  {alert.confidence && (
                    <p className="text-sm text-gray-600">
                      Confidence: {(alert.confidence * 100).toFixed(1)}%
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AlertList;
