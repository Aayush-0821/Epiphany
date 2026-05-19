import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";

let io: Server;

export const initSocket = (server: HttpServer): Server => {
  io = new Server(server, {
    cors: {
      origin: "*", // change in production
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket: Socket) => {
    console.log(`User connected: ${socket.id}`);

    // 🔥 Example: Run Code Event
    socket.on("run-code", async (code: string) => {
      console.log("Code received:", code);

      // Simulate streaming output
      let count = 0;
      const interval = setInterval(() => {
        count++;

        socket.emit("code-output", `Output line ${count}`);

        if (count === 5) {
          clearInterval(interval);
          socket.emit("code-output", "Execution Finished ✅");
        }
      }, 1000);
    });

    // 🔔 Example: Notification Event
    socket.on("send-notification", (message: string) => {
      io.emit("receive-notification", message);
    });

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });

  return io;
};

// Optional: access io anywhere
export const getIO = (): Server => {
  if (!io) {
    throw new Error("Socket.io not initialized!");
  }
  return io;
};