import { Router } from "express";

export default function apiRouter() {
  const router = Router(); // <== create an express router instance

  // dynamic query get endpoint to demonstrate handling of GET requests with query parameters
    router.get("/qs", (req, res) => {
        const { message } = req.query;
        if (!message || typeof message !== "string" || message.trim() === "")
        return res.status(400).json({ error: "Invalid message" });
        res.json({ echoedMessage: message });
    });

  // Demo healthchek endpoint to check if the API server is running
  router.get("/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Demo HTTP Post request endpoint to demonstrate handling of POST requests
  router.post("/echo", (req, res) => {
    const { message } = req.body;
    if (!message || typeof message !== "string" || message.trim() === "")
      return res.status(400).json({ error: "Invalid message" });

    res.json({ echoedMessage: message });
  });

  // Root / route to provide basic information about the API
  router.get("/", (req, res) => {
    res.json({
      message: "Welcome to the API server!",
      routes: [
        {
          method: "GET",
          path: "/health",
          description: "Check the health of the API server",
        },
        {
          method: "POST",
          path: "/echo",
          description: "Echo back the message sent in the request body",
        },
        {
          method: "GET",
          path: "/qs",
          description: "Get query string parameters",
        },
        {
          method: "GET",
          path: "/",
          description: "Get basic information about the API server",
        },
      ],
    });
  });

  return router; // <== return the express router instance
}
