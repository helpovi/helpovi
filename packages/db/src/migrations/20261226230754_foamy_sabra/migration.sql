CREATE TABLE `open_question` (
	`id` text PRIMARY KEY,
	`bot_id` text NOT NULL,
	`topic` text,
	`user_id` text NOT NULL,
	`questions` text NOT NULL,
	`asked_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`until` integer NOT NULL,
	`dismissed_at` integer,
	CONSTRAINT `fk_open_question_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE INDEX `open_question_user_idx` ON `open_question` (`user_id`);