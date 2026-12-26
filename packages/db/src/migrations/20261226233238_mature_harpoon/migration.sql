CREATE TABLE `went_on` (
	`id` text PRIMARY KEY,
	`place` text NOT NULL,
	`bot_id` text NOT NULL,
	`topic` text,
	`routine` text,
	`run` text,
	`started_at` integer,
	`said` text,
	`open` text,
	`told_in` text,
	`at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
ALTER TABLE `carry_on` ADD `follow_ups` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX `went_on_run_idx` ON `went_on` (`run`);--> statement-breakpoint
CREATE INDEX `went_on_routine_idx` ON `went_on` (`bot_id`,`routine`,`at`);--> statement-breakpoint
CREATE INDEX `went_on_at_idx` ON `went_on` (`at`);