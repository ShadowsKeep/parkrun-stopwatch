CREATE TABLE `events` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`start_time` text,
	`finish_time` text,
	`created_at` integer NOT NULL
);
