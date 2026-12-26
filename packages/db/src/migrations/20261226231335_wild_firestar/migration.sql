CREATE TABLE `work_claim` (
	`id` text PRIMARY KEY,
	`place` text NOT NULL,
	`bot_id` text NOT NULL,
	`topic` text,
	`row_id` integer,
	`work` text,
	`run` text,
	`state` text NOT NULL,
	`claims` text NOT NULL,
	`told_in` text,
	`at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
ALTER TABLE `bot_action` ADD `proof` text;--> statement-breakpoint
CREATE INDEX `work_claim_reply_idx` ON `work_claim` (`bot_id`,`row_id`);--> statement-breakpoint
CREATE INDEX `work_claim_work_idx` ON `work_claim` (`place`,`work`,`at`);--> statement-breakpoint
CREATE INDEX `work_claim_run_idx` ON `work_claim` (`run`);--> statement-breakpoint
CREATE INDEX `work_claim_state_idx` ON `work_claim` (`state`,`at`);