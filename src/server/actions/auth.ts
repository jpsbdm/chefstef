"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { users } from "@/db/schema";
import {
  hashPassword,
  verifyPassword,
  createToken,
  getAuthCookieName,
} from "@/lib/auth";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";

const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(1, "Senha obrigatória"),
});

const registerSchema = z.object({
  name: z.string().min(1, "Nome obrigatório"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Senha com pelo menos 6 caracteres"),
});

export type LoginResult = { ok: true } | { ok: false; error: string };
export type RegisterResult = { ok: true } | { ok: false; error: string };

export async function login(
  _prev: unknown,
  formData: FormData
): Promise<LoginResult> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    const msg = parsed.error.issues[0]?.message;
    return { ok: false, error: typeof msg === "string" ? msg : "Dados inválidos" };
  }
  const { email, password } = parsed.data;

  if (!db) return { ok: false, error: "Banco de dados não configurado" };
  const [user] = await db.select().from(users).where(eq(users.email, email));
  if (!user) return { ok: false, error: "Email ou senha incorretos" };

  const valid = await verifyPassword(password, user.password);
  if (!valid) return { ok: false, error: "Email ou senha incorretos" };

  const token = await createToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  const cookieStore = await cookies();
  cookieStore.set(getAuthCookieName(), token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 365 * 24 * 60 * 60,
    path: "/",
  });

  redirect("/");
}

export async function register(
  _prev: unknown,
  formData: FormData
): Promise<RegisterResult> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    const msg = parsed.error.issues[0]?.message;
    return { ok: false, error: typeof msg === "string" ? msg : "Dados inválidos" };
  }
  const { name, email, password } = parsed.data;

  if (!db) return { ok: false, error: "Banco de dados não configurado" };
  const [existing] = await db.select().from(users).where(eq(users.email, email));
  if (existing) return { ok: false, error: "Este email já está cadastrado" };

  const allUsers = await db.select().from(users);
  const role = allUsers.length === 0 ? "admin" : "user";

  const hash = await hashPassword(password);
  await db!.insert(users).values({
    name,
    email,
    password: hash,
    role,
  });

  const [newUser] = await db!.select().from(users).where(eq(users.email, email));
  if (!newUser) return { ok: false, error: "Erro ao criar usuário" };

  const token = await createToken({
    userId: newUser.id,
    email: newUser.email,
    role: newUser.role,
  });

  const cookieStore = await cookies();
  cookieStore.set(getAuthCookieName(), token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 365 * 24 * 60 * 60,
    path: "/",
  });

  redirect("/");
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(getAuthCookieName());
  redirect("/login");
}
