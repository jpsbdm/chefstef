import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "@/db/schema";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

// For serverless (Vercel): use a single connection per invocation or pool with small size.
// TiDB Cloud requires SSL: ssl is in the connection string.
const pool = mysql.createPool(connectionString);

export const db = drizzle(pool, { schema, mode: "default" });
