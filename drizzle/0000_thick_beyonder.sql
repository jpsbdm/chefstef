CREATE TABLE `clients` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`phone` varchar(50),
	`address` text,
	`post_code` varchar(20),
	`observations` text,
	`last_order_date` datetime,
	`created_at` datetime NOT NULL DEFAULT '2026-03-01 04:45:49.597',
	CONSTRAINT `clients_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `menu_options` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`price` decimal(10,2) NOT NULL,
	`active` boolean NOT NULL DEFAULT true,
	`display_order` int NOT NULL DEFAULT 0,
	`created_at` datetime NOT NULL DEFAULT '2026-03-01 04:45:49.597',
	CONSTRAINT `menu_options_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `order_items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`order_id` int NOT NULL,
	`menu_option_id` int,
	`quantity` int NOT NULL,
	CONSTRAINT `order_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `orders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`client_id` int,
	`client_name` varchar(255) NOT NULL,
	`week_id` int NOT NULL,
	`paid` boolean NOT NULL DEFAULT false,
	`observations` text,
	`delivery_fee` decimal(10,2) NOT NULL DEFAULT '0',
	`delivery_address` text,
	`status` enum('pendente','preparando','entregue') NOT NULL DEFAULT 'pendente',
	`created_at` datetime NOT NULL DEFAULT '2026-03-01 04:45:49.597',
	CONSTRAINT `orders_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(255) NOT NULL,
	`password` varchar(255) NOT NULL,
	`name` varchar(255) NOT NULL,
	`role` enum('admin','user') NOT NULL DEFAULT 'user',
	`created_at` datetime NOT NULL DEFAULT '2026-03-01 04:45:49.596',
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `weeks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`week_number` int NOT NULL,
	`start_date` datetime NOT NULL,
	`end_date` datetime NOT NULL,
	`created_at` datetime NOT NULL DEFAULT '2026-03-01 04:45:49.596',
	CONSTRAINT `weeks_id` PRIMARY KEY(`id`),
	CONSTRAINT `weeks_week_number_unique` UNIQUE(`week_number`)
);
--> statement-breakpoint
ALTER TABLE `order_items` ADD CONSTRAINT `order_items_order_id_orders_id_fk` FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `order_items` ADD CONSTRAINT `order_items_menu_option_id_menu_options_id_fk` FOREIGN KEY (`menu_option_id`) REFERENCES `menu_options`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `orders` ADD CONSTRAINT `orders_client_id_clients_id_fk` FOREIGN KEY (`client_id`) REFERENCES `clients`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `orders` ADD CONSTRAINT `orders_week_id_weeks_id_fk` FOREIGN KEY (`week_id`) REFERENCES `weeks`(`id`) ON DELETE no action ON UPDATE no action;