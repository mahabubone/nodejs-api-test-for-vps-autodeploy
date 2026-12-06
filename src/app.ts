import express from "express";
import cors from "cors";

export default function expressApp() {
  const app = express(); // <== create an express app instance

  app.use(express.json()); // <== middleware to parse JSON request bodies
  app.use(express.urlencoded({ extended: true })); // <== middleware to parse URL-encoded request bodies
  app.use(cors({ origin: "*" })); // <== middleware to enable CORS, tweaked to allow requests from any origin

  // Import and use the API router for handling API routes
  import("./api.js").then((module) => {
    const apiRouter = module.default();
    app.use("/", apiRouter);
  });

  return app; // <== return the express app instance
}
