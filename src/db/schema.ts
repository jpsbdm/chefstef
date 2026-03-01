import {
  mysqlTable,
  int,
  varchar,
  text,
  datetime,
  boolean,
  decimal,
  mysqlEnum,
} from "drizzle-orm/mysql-core";

export const userRoleEnum = mysqlEnum("role", ["admin", "user"]);
export const orderStatusEnum = mysqlEnum("status", [
  "pendente",
  "preparando",
  "entregue",
]);

export const users = mysqlTable("users", {
  id: int("id").primaryKey().autoincrement(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  role: userRoleEnum.notNull().default("user"),
  createdAt: datetime("created_at").default(new Date()).notNull(),
});

export const weeks = mysqlTable("weeks", {
  id: int("id").primaryKey().autoincrement(),
  weekNumber: int("week_number").notNull().unique(),
  startDate: datetime("start_date").notNull(),
  endDate: datetime("end_date").notNull(),
  createdAt: datetime("created_at").default(new Date()).notNull(),
});

export const clients = mysqlTable("clients", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  address: text("address"),
  postCode: varchar("post_code", { length: 20 }),
  observations: text("observations"),
  lastOrderDate: datetime("last_order_date"),
  createdAt: datetime("created_at").default(new Date()).notNull(),
});

export const menuOptions = mysqlTable("menu_options", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  active: boolean("active").default(true).notNull(),
  displayOrder: int("display_order").default(0).notNull(),
  createdAt: datetime("created_at").default(new Date()).notNull(),
});

export const orders = mysqlTable("orders", {
  id: int("id").primaryKey().autoincrement(),
  clientId: int("client_id").references(() => clients.id),
  clientName: varchar("client_name", { length: 255 }).notNull(),
  weekId: int("week_id")
    .notNull()
    .references(() => weeks.id),
  paid: boolean("paid").default(false).notNull(),
  observations: text("observations"),
  deliveryFee: decimal("delivery_fee", { precision: 10, scale: 2 })
    .default("0")
    .notNull(),
  deliveryAddress: text("delivery_address"),
  status: orderStatusEnum.notNull().default("pendente"),
  createdAt: datetime("created_at").default(new Date()).notNull(),
});

export const orderItems = mysqlTable(
  "order_items",
  {
    id: int("id").primaryKey().autoincrement(),
    orderId: int("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    menuOptionId: int("menu_option_id").references(() => menuOptions.id),
    quantity: int("quantity").notNull(),
  }
);
