CREATE TABLE `helpers_choice` (
	`bot_id` text PRIMARY KEY,
	`service` text,
	`model` text,
	`chosen` integer DEFAULT false NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `card_ceiling` (
	`card_id` text PRIMARY KEY,
	`lifted_at` integer,
	`lifted_by` text,
	`stopped_at` integer,
	`bot_id` text,
	`to_bot_id` text,
	`used` integer,
	`usual` integer,
	`ceiling` integer
);
