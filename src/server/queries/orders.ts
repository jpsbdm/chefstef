"use server";

import { db } from "@/lib/db";
import { orders, orderItems, menuOptions, weeks } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function getOrders() {
  if (!db) return [];
  return db
    .select({
      id: orders.id,
      clientId: orders.clientId,
      clientName: orders.clientName,
      weekId: orders.weekId,
      paid: orders.paid,
      status: orders.status,
      deliveryFee: orders.deliveryFee,
      observations: orders.observations,
      createdAt: orders.createdAt,
      weekStartDate: weeks.startDate,
      weekEndDate: weeks.endDate,
    })
    .from(orders)
    .leftJoin(weeks, eq(orders.weekId, weeks.id))
    .orderBy(desc(orders.createdAt));
}

export async function getOrdersByWeek(weekId: number) {
  if (!db) return [];
  return db
    .select({
      id: orders.id,
      clientId: orders.clientId,
      clientName: orders.clientName,
      weekId: orders.weekId,
      paid: orders.paid,
      status: orders.status,
      deliveryFee: orders.deliveryFee,
      observations: orders.observations,
      createdAt: orders.createdAt,
    })
    .from(orders)
    .where(eq(orders.weekId, weekId));
}

export async function getOrderById(id: number) {
  if (!db) return null;
  const [order] = await db.select().from(orders).where(eq(orders.id, id));
  if (!order) return null;

  const items = await db
    .select({
      id: orderItems.id,
      orderId: orderItems.orderId,
      menuOptionId: orderItems.menuOptionId,
      quantity: orderItems.quantity,
      menuOptionName: menuOptions.name,
      menuOptionPrice: menuOptions.price,
    })
    .from(orderItems)
    .leftJoin(menuOptions, eq(orderItems.menuOptionId, menuOptions.id))
    .where(eq(orderItems.orderId, id));

  return { ...order, items };
}
