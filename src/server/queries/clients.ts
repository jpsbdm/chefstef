"use server";

import { db } from "@/lib/db";
import { clients } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function getClients() {
  if (!db) return [];
  return db.select().from(clients).orderBy(asc(clients.name));
}

export async function getClientById(id: number) {
  if (!db) return null;
  const [client] = await db.select().from(clients).where(eq(clients.id, id));
  return client ?? null;
}
