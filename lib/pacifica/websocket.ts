type Handler = (data: Record<string, unknown>) => void;

class PacificaWebSocketManager {
  private ws: WebSocket | null = null;
  private handlers = new Map<string, Set<Handler>>();
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private shouldConnect = false;

  connect() {
    this.shouldConnect = true;
    this._connect();
  }

  private _connect() {
    if (typeof window === 'undefined') return;
    this.ws = new WebSocket(process.env.NEXT_PUBLIC_PACIFICA_WS_URL!);

    this.ws.onopen = () => {
      this.handlers.forEach((_, channel) =>
        this._send({ type: 'subscribe', channel })
      );
    };

    this.ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        const channel = msg.channel ?? msg.type ?? '';
        this.handlers.get(channel)?.forEach((h) => h(msg));
      } catch {
        // ignore parse errors
      }
    };

    this.ws.onclose = () => {
      if (this.shouldConnect) {
        this.reconnectTimer = setTimeout(() => this._connect(), 3000);
      }
    };
  }

  subscribe(channel: string, handler: Handler): () => void {
    if (!this.handlers.has(channel)) {
      this.handlers.set(channel, new Set());
      this._send({ type: 'subscribe', channel });
    }
    this.handlers.get(channel)!.add(handler);
    return () => {
      const set = this.handlers.get(channel);
      set?.delete(handler);
      if (set?.size === 0) {
        this.handlers.delete(channel);
        this._send({ type: 'unsubscribe', channel });
      }
    };
  }

  private _send(msg: object) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(msg));
    }
  }

  disconnect() {
    this.shouldConnect = false;
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.ws?.close();
  }
}

export const pacificaWs = new PacificaWebSocketManager();
