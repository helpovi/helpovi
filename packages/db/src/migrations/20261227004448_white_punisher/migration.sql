CREATE TABLE `asked_question` (
	`id` text PRIMARY KEY,
	`bot_id` text NOT NULL,
	`at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `decide_alone_left` (
	`id` text PRIMARY KEY,
	`bot_id` text NOT NULL,
	`for_user` text,
	`title` text NOT NULL,
	`until` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `asked_question_at_idx` ON `asked_question` (`at`);--> statement-breakpoint
CREATE INDEX `decide_alone_left_bot_idx` ON `decide_alone_left` (`bot_id`);