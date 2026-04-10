import { Hono } from "hono";
import { ConsumerService } from "../../services/consumer.service";
import { getScopedDb } from "../../db";

const app = new Hono<{ Variables: { user: any } }>();

// GET /api/consumers/dashboard/:id
app.get("/dashboard/:id", async (c) => {
  const user = c.get("user");
  const consumerId = c.req.param("id");

  if (!user.tenantId) {
    return c.json({ success: false, error: "User tenant not found" }, 403);
  }

  const scopedDb = await getScopedDb(user.userId);

  try {
    const dashboard = await ConsumerService.getDashboard(
      user.tenantId,
      consumerId,
      scopedDb
    );

    return c.json({
      success: true,
      data: dashboard,
    });
  } catch (error: any) {
    return c.json({ success: false, error: error.message }, 400);
  }
});

// GET /api/consumers/profile/:id
app.get("/profile/:id", async (c) => {
  const user = c.get("user");
  const consumerId = c.req.param("id");

  const scopedDb = await getScopedDb(user.userId);

  try {
    const profile = await ConsumerService.getProfile(consumerId, scopedDb);

    return c.json({
      success: true,
      data: profile,
    });
  } catch (error: any) {
    return c.json({ success: false, error: error.message }, 400);
  }
});

export default app;
