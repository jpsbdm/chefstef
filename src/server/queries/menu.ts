"use server";

import { db } from "@/lib/db";
import { menuOptions } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function getMenuOptions() {
  if (!db) return [];
  return db
    .select()
    .from(menuOptions)
    .where(eq(menuOptions.active, true))
    .orderBy(asc(menuOptions.displayOrder), asc(menuOptions.name));
}

export async function getActiveMenuOptions() {
  return getMenuOptions();
}
