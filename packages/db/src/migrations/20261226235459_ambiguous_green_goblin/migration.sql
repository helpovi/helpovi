CREATE TABLE `hermes_trial` (
	`id` text PRIMARY KEY,
	`installation_id` text NOT NULL,
	`version` text NOT NULL,
	`state` text NOT NULL,
	`bot_id` text NOT NULL,
	`attempt` integer DEFAULT 1 NOT NULL,
	`not_before` integer,
	`session` text,
	`job_id` text,
	`chat` text,
	`chat_reason` text,
	`routine` text,
	`routine_reason` text,
	`at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`started_at` integer,
	`ended_at` integer
);
--> statement-breakpoint
ALTER TABLE `repair` ADD `reason` text;--> statement-breakpoint
CREATE INDEX `hermes_trial_installation_idx` ON `hermes_trial` (`installation_id`,`at`);