import { useEffect, useRef } from "react";
import { useAuth } from "./useAuth";
import { websocketService } from "../services/websocket";

export const useWebSocket = (onAlert: (data: any) => void) => {
  const { user } = useAuth();
  const onAlertRef = useRef(onAlert);

  useEffect(() => {
    onAlertRef.current = onAlert;
  }, [onAlert]);

  useEffect(() => {
    if (!user) return;

    const token = localStorage.getItem("token");
    if (!token) return;

    websocketService.connect(user.id, token);

    const handleAlert = (data: any) => {
      onAlertRef.current(data);
    };

    websocketService.on("NEW_ALERT", handleAlert);

    return () => {
      websocketService.off("NEW_ALERT", handleAlert);
      websocketService.disconnect();
    };
  }, [user]);
};
