import "dotenv/config";
import expressApp from "./app.js";

const PORT = parseInt(process.env.PORT || "3000"); // <== get the port from environment variables or default to 3000

const server = expressApp().listen(PORT, "0.0.0.0", () => {
  console.log(`API Server [Node.js API test-app] is running on port ${PORT}`);
});

const shutdown = (signal: string) => {
  console.log(`${signal} received. Shutting down...`);

  server.close(() => {
    process.exit(0);
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
