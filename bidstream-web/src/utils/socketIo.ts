import { io } from "socket.io-client";

const url =
  import.meta.env.VITE_SOCKET_URL ||
  (import.meta.env.DEV ? window.location.origin : "http://localhost:3000");

export const socket = io(url, {
  transports: ["websocket"],
});
