"use server";

import { db } from "@/lib/db";
import { clients, orders } from "@/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const clientSchema = z.object({
  name: z.string().min(1, "Nome obrigatório"),
  phone: z.string().optional(),
  address: z.string().optional(),
  postCode: z.string().optional(),
  observations: z.string().optional(),
});

export type ClientResult = { ok: true } | { ok: false; error: string };

export async function createClient(
  _prev: unknown,
  formData: FormData
): Promise<ClientResult> {
  const parsed = clientSchema.safeParse({
    name: formData.get("name"),
    phone: (formData.get("phone") as string) || undefined,
    address: (formData.get("address") as string) || undefined,
    postCode: (formData.get("postCode") as string) || undefined,
    observations: (formData.get("observations") as string) || undefined,
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos" };
  }
  if (!db) return { ok: false, error: "Banco de dados não configurado" };
  await db.insert(clients).values(parsed.data);
  revalidatePath("/clientes");
  redirect("/clientes");
}

export async function updateClient(
  id: number,
  _prev: unknown,
  formData: FormData
): Promise<ClientResult> {
  const parsed = clientSchema.safeParse({
    name: formData.get("name"),
    phone: (formData.get("phone") as string) || undefined,
    address: (formData.get("address") as string) || undefined,
    postCode: (formData.get("postCode") as string) || undefined,
    observations: (formData.get("observations") as string) || undefined,
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos" };
  }
  if (!db) return { ok: false, error: "Banco de dados não configurado" };
  await db.update(clients).set(parsed.data).where(eq(clients.id, id));
  revalidatePath("/clientes");
  redirect("/clientes");
}

export async function deleteClient(id: number): Promise<ClientResult> {
  if (!db) return { ok: false, error: "Banco de dados não configurado" };
  // Check FK constraint (orders referencing this client)
  const [existing] = await db
    .select({ id: orders.id })
    .from(orders)
    .where(eq(orders.clientId, id))
    .limit(1);
  if (existing) {
    return {
      ok: false,
      error: "Cliente possui pedidos vinculados. Exclua os pedidos antes de excluir o cliente.",
    };
  }
  await db.delete(clients).where(eq(clients.id, id));
  revalidatePath("/clientes");
  return { ok: true };
}
