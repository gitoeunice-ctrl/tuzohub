import { Context, Next } from "hono";
import { supabase } from "../../lib/supabase";
import { db } from "../../db";
import { users } from "../../db/schema";
import { eq } from "drizzle-orm";

export interface AuthContext {
  userId: string;
  tenantId: string | null;
  role: string | null;
}

export const authMiddleware = async (c: Context, next: Next) => {
  const authHeader = c.req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return c.json({ error: "Unauthorized: Missing or invalid token" }, 401);
  }

  const token = authHeader.split(" ")[1];

  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) {
      return c.json({ error: "Unauthorized: Invalid token" }, 401);
    }

    // Lookup user in our DB to get tenantId and role
    const dbUser = await db.query.users.findFirst({
      where: eq(users.id, user.id),
    });

    if (!dbUser) {
      return c.json({ error: "User not found in system" }, 403);
    }

    // Attach to context
    c.set("user", {
      userId: user.id,
      tenantId: dbUser.tenantId,
      role: dbUser.role,
    });

    await next();
  } catch (err) {
    console.error("Auth middleware error:", err);
    return c.json({ error: "Internal Server Error during authentication" }, 500);
  }
};
