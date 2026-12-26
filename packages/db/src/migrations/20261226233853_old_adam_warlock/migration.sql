CREATE TABLE `goal_drive` (
	`goal_id` text PRIMARY KEY,
	`since` integer NOT NULL,
	`looks` integer DEFAULT 0 NOT NULL,
	`fruitless` integer DEFAULT 0 NOT NULL,
	`stopped_at` integer,
	`look_at` integer,
	`look_bot_id` text,
	`look_card_id` text,
	`look_ended_at` integer,
	`result` text,
	`wait_until` integer,
	`wait_reason` text
);
--> statement-breakpoint
ALTER TABLE `goal` ADD `left_to` text;