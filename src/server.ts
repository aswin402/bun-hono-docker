import { Hono } from "hono";
import { logger as httpLogger } from "hono/logger";
import { cors } from "hono/cors";
import { logger } from "./utils/logger";

const app = new Hono();

const PORT = process.env.PORT || 3000;

/**
 * Middlewares
 */
app.use("*", httpLogger());
app.use(
  "*",
  cors({
    origin: "*",
    credentials: true,
  })
);

/**
 * Routes
 */
app.get("/", (c) => {
  logger.info("Root route hit");
  return c.text(`running on ${PORT}`);
});

app.get("/health", (c) => {
  return c.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});


 // 404 handler
app.notFound((c) =>
  c.json({ message: "Route not found" }, 404)
);



 // Server start log
logger.info(`Server initialized on port ${PORT}`);

export default {
  port: PORT,
  fetch: app.fetch,
};

