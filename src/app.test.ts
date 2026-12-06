import { describe, it, expect } from "vitest";
import request from "supertest";

import app from "./app.js";

describe("API Server", () => {
  const application = app(); // <== create an express app instance

  it("should return API status", async () => {
    const response = await request(application).get("/"); // <== call the express app instance to handle the request

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Welcome to the API server!");
  });

  it("should return health status", async () => {
    const response = await request(application).get("/health");

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  it("should echo back the message sent in the request body", async () => {
    const message = "Hello, API server!";
    const response = await request(application).post("/echo").send({ message });

    expect(response.status).toBe(200);
    expect(response.body.echoedMessage).toBe(message);
  });

  it("should return 400 for invalid message in /echo endpoint", async () => {
    const response = await request(application)
      .post("/echo")
      .send({ message: "" });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe("Invalid message");
  });
});
