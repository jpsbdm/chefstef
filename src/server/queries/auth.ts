"use server";

import { db } from "@/lib/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";

/** Usuário fake quando em dev sem banco (SKIP_AUTH) para testar a interface. */
const DEV_FAKE_USER = {
  id: 0,
  email: "dev@local",
  name: "Dev (sem login)",
  role: "admin" as const,
};

export async function getMe() {
  if (process.env.NODE_ENV === "development" && !db) {
    return DEV_FAKE_USER;
  }
  const session = await getSession();
  if (!session || !db) return null;
  const [user] = await db
    .select({ id: users.id, email: users.email, name: users.name, role: users.role })
    .from(users)
    .where(eq(users.id, session.userId));
  return user ?? null;
}
