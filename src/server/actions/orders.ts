"use server";

import { db } from "@/lib/db";
import { orders, orderItems } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type OrderResult = { ok: true } | { ok: false; error: string };

type ItemInput = { menuOptionId: number; quantity: number };

function parseOrderForm(formData: FormData): {
  clientId: number | null;
  clientName: string;
  weekId: number;
  paid: boolean;
  observations: string | undefined;
  deliveryFee: string;
  deliveryAddress: string | undefined;
  status: "pendente" | "preparando" | "entregue";
  items: ItemInput[];
} | { error: string } {
  const clientName = (formData.get("clientName") as string)?.trim();
  if (!clientName) return { error: "Nome do cliente obrigatório" };

  const weekId = Number(formData.get("weekId"));
  if (!weekId) return { error: "Semana obrigatória" };

  const itemsJson = formData.get("items") as string;
  let items: ItemInput[] = [];
  try {
    items = JSON.parse(itemsJson);
  } catch {
    return { error: "Itens inválidos" };
  }
  if (!Array.isArray(items) || items.length === 0) {
    return { error: "Adicione pelo menos 1 item ao pedido" };
  }

  const rawClientId = formData.get("clientId") as string;
  const statusRaw = (formData.get("status") as string) || "pendente";
  const validStatuses = ["pendente", "preparando", "entregue"] as const;
  const status = validStatuses.includes(statusRaw as never)
    ? (statusRaw as "pendente" | "preparando" | "entregue")
    : "pendente";

  return {
    clientId: rawClientId ? Number(rawClientId) : null,
    clientName,
    weekId,
    paid: formData.get("paid") === "on",
    observations: (formData.get("observations") as string) || undefined,
    deliveryFee: (formData.get("deliveryFee") as string) || "0",
    deliveryAddress: (formData.get("deliveryAddress") as string) || undefined,
    status,
    items,
  };
}

export async function createOrder(
  _prev: unknown,
  formData: FormData
): Promise<OrderResult> {
  if (!db) return { ok: false, error: "Banco de dados não configurado" };

  const parsed = parseOrderForm(formData);
  if ("error" in parsed) return { ok: false, error: parsed.error };

  const { items, ...orderData } = parsed;

  const [created] = await db.insert(orders).values(orderData).$returningId();
  const orderId = created.id;

  await db.insert(orderItems).values(
    items.map((item) => ({
      orderId,
      menuOptionId: item.menuOptionId,
      quantity: item.quantity,
    }))
  );

  revalidatePath("/pedidos");
  redirect("/pedidos");
}

export async function updateOrder(
  id: number,
  _prev: unknown,
  formData: FormData
): Promise<OrderResult> {
  if (!db) return { ok: false, error: "Banco de dados não configurado" };

  const parsed = parseOrderForm(formData);
  if ("error" in parsed) return { ok: false, error: parsed.error };

  const { items, ...orderData } = parsed;

  await db.update(orders).set(orderData).where(eq(orders.id, id));

  // Replace items: delete old, insert new
  await db.delete(orderItems).where(eq(orderItems.orderId, id));
  await db.insert(orderItems).values(
    items.map((item) => ({
      orderId: id,
      menuOptionId: item.menuOptionId,
      quantity: item.quantity,
    }))
  );

  revalidatePath("/pedidos");
  redirect("/pedidos");
}

export async function deleteOrder(id: number): Promise<OrderResult> {
  if (!db) return { ok: false, error: "Banco de dados não configurado" };
  // orderItems cascade on delete (defined in schema)
  await db.delete(orders).where(eq(orders.id, id));
  revalidatePath("/pedidos");
  return { ok: true };
}

export async function updateOrderStatus(
  id: number,
  status: "pendente" | "preparando" | "entregue"
): Promise<OrderResult> {
  if (!db) return { ok: false, error: "Banco de dados não configurado" };
  await db.update(orders).set({ status }).where(eq(orders.id, id));
  revalidatePath("/pedidos");
  return { ok: true };
}

export async function toggleOrderPaid(
  id: number,
  paid: boolean
): Promise<OrderResult> {
  if (!db) return { ok: false, error: "Banco de dados não configurado" };
  await db.update(orders).set({ paid }).where(eq(orders.id, id));
  revalidatePath("/pedidos");
  return { ok: true };
}
