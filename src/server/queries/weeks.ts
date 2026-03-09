"use server";

import { db } from "@/lib/db";
import { weeks } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

/** Returns current datetime adjusted to Brisbane (UTC+10) */
function getBrisbaneNow(): Date {
  return new Date(Date.now() + 10 * 60 * 60 * 1000);
}

/** Returns the Tuesday (00:00 UTC) of the current Brisbane week */
function getWeekStartDate(from: Date): Date {
  const day = from.getUTCDay(); // 0=Sun 1=Mon 2=Tue 3=Wed 4=Thu 5=Fri 6=Sat
  const daysFromTuesday = (day - 2 + 7) % 7;
  const start = new Date(from);
  start.setUTCDate(from.getUTCDate() - daysFromTuesday);
  start.setUTCHours(0, 0, 0, 0);
  return start;
}

export async function getOrCreateCurrentWeek() {
  if (!db) return null;
  const now = getBrisbaneNow();
  const startDate = getWeekStartDate(now);
  const endDate = new Date(startDate);
  endDate.setUTCDate(startDate.getUTCDate() + 6);
  endDate.setUTCHours(23, 59, 59, 0);

  // Unique weekNumber: Tuesday-aligned weeks since Unix epoch / 7 days
  const weekNumber = Math.floor(startDate.getTime() / (7 * 24 * 60 * 60 * 1000));

  const [existing] = await db.select().from(weeks).where(eq(weeks.weekNumber, weekNumber));
  if (existing) return existing;

  await db.insert(weeks).values({ weekNumber, startDate, endDate });
  const [created] = await db.select().from(weeks).where(eq(weeks.weekNumber, weekNumber));
  return created ?? null;
}

export async function getWeeks() {
  if (!db) return [];
  return db.select().from(weeks).orderBy(desc(weeks.startDate));
}

export async function getActiveWeek() {
  return getOrCreateCurrentWeek();
}
