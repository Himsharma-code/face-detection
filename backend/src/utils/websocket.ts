import { WebSocketServer, WebSocket } from "ws";

interface WebSocketClient {
  ws: WebSocket;
  userId: string;
}

export class WebSocketManager {
  private static instance: WebSocketManager;
  private wss: WebSocketServer | null = null;
  private clients: Map<string, WebSocketClient[]> = new Map();

  static getInstance(wss?: WebSocketServer): WebSocketManager {
    if (!WebSocketManager.instance) {
      WebSocketManager.instance = new WebSocketManager(wss);
    }
    return WebSocketManager.instance;
  }

  constructor(wss?: WebSocketServer) {
    if (wss) {
      this.wss = wss;
      this.setupWebSocketServer();
    }
  }

  private setupWebSocketServer() {
    if (!this.wss) return;

    this.wss.on("connection", (ws: WebSocket, request: any) => {
      const url = new URL(request.url, "http://localhost");
      const userId = url.searchParams.get("userId");

      if (!userId) {
        ws.close();
        return;
      }

      this.addClient(userId, ws);

      ws.on("close", () => {
        this.removeClient(userId, ws);
      });

      ws.on("error", () => {
        this.removeClient(userId, ws);
      });
    });
  }

  private addClient(userId: string, ws: WebSocket) {
    if (!this.clients.has(userId)) {
      this.clients.set(userId, []);
    }
    this.clients.get(userId)!.push({ ws, userId });
  }

  private removeClient(userId: string, ws: WebSocket) {
    const userClients = this.clients.get(userId);
    if (userClients) {
      const filtered = userClients.filter((client) => client.ws !== ws);
      if (filtered.length === 0) {
        this.clients.delete(userId);
      } else {
        this.clients.set(userId, filtered);
      }
    }
  }

  public broadcastToUser(userId: string, message: any) {
    const userClients = this.clients.get(userId);
    if (userClients) {
      const messageStr = JSON.stringify(message);
      userClients.forEach((client) => {
        if (client.ws.readyState === WebSocket.OPEN) {
          client.ws.send(messageStr);
        }
      });
    }
  }

  public broadcastToAll(message: any) {
    const messageStr = JSON.stringify(message);
    this.clients.forEach((clients) => {
      clients.forEach((client) => {
        if (client.ws.readyState === WebSocket.OPEN) {
          client.ws.send(messageStr);
        }
      });
    });
  }
}
