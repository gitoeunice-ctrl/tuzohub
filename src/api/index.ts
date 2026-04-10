import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { prettyJSON } from "hono/pretty-json";
import { authMiddleware } from "./middleware/auth";
import loyaltyRoutes from "./routes/loyalty";
import consumerRoutes from "./routes/consumer";

type Variables = {
  user: {
    userId: string;
    tenantId: string | null;
    role: string | null;
  }
};

const app = new Hono<{ Variables: Variables }>().basePath("/api");

// Middleware
app.use("*", logger());
app.use("*", prettyJSON());
app.use("*", cors({
  origin: "*", // Adjust for production
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization"],
  exposeHeaders: ["Content-Length"],
  maxAge: 600,
  credentials: true,
}));

// Public Routes
app.get("/health", (c) => {
  return c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    service: "TuzoHub API",
    version: "2026.1.0"
  });
});

// Protected Routes
app.use("*", authMiddleware);

app.get("/me", (c) => {
  const user = c.get("user");
  return c.json({
    success: true,
    user
  });
});

// Mounted Routes
app.route("/loyalty", loyaltyRoutes);
app.route("/consumers", consumerRoutes);

// Error Handling
app.onError((err, c) => {
  console.error(`${err}`);
  return c.json({
    error: err.message || "Internal Server Error",
    success: false
  }, 500);
});


export default app;
