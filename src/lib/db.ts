import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import * as schema from "@/db/schema";

const connectionString = process.env.DATABASE_URL;

// Allow build without DATABASE_URL; at runtime auth and queries need it.
export const db: MySql2Database<typeof schema> | null = connectionString
  ? drizzle(connectionString, { schema, mode: "default" })
  : null;
