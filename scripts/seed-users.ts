/**
 * Cria contas e itens padrão do cardápio.
 * Rodar com: npm run db:seed
 * Requer DATABASE_URL em .env.local e tabelas já criadas (db:migrate).
 */
import "./load-env";
import bcrypt from "bcryptjs";
import { drizzle } from "drizzle-orm/mysql2";
import * as schema from "../src/db/schema";
import { users, menuOptions } from "../src/db/schema";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error("Defina DATABASE_URL em .env.local");
  process.exit(1);
}

const db = drizzle(DATABASE_URL, { schema, mode: "default" });

const contas = [
  { name: "João Silveira", email: "joaopedrosilveira48@gmail.com", password: "wraogmti.ab", role: "admin" as const },
  { name: "Stef",          email: "smklaiber@hotmail.com",          password: "wraogmti.ab", role: "user" as const },
];

const itensCardapio = [
  { name: "Marmita", price: "15.00", displayOrder: 1 },
  { name: "Pão",     price: "3.35",  displayOrder: 2 },
];

async function seed() {
  // Seed users
  for (const { name, email, password, role } of contas) {
    const hash = await bcrypt.hash(password, 10);
    try {
      await db.insert(users).values({ name, email, password: hash, role });
      console.log("Usuário criado:", email);
    } catch (e: unknown) {
      if (e && typeof e === "object" && "code" in e && (e as { code: string }).code === "ER_DUP_ENTRY") {
        console.log("Usuário já existe:", email);
      } else {
        throw e;
      }
    }
  }

  // Seed menu options
  for (const item of itensCardapio) {
    try {
      await db.insert(menuOptions).values(item);
      console.log("Item criado:", item.name, `— R$ ${item.price}`);
    } catch (e: unknown) {
      if (e && typeof e === "object" && "code" in e && (e as { code: string }).code === "ER_DUP_ENTRY") {
        console.log("Item já existe:", item.name);
      } else {
        throw e;
      }
    }
  }

  console.log("\nSeed concluído!");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
