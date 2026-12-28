CREATE TABLE `lesson_gap` (
	`id` text PRIMARY KEY,
	`user_id` text NOT NULL,
	`bot_id` text NOT NULL,
	`subject` text NOT NULL,
	`key` text NOT NULL,
	`question` text NOT NULL,
	`times` integer DEFAULT 1 NOT NULL,
	`state` text DEFAULT 'open' NOT NULL,
	`at` integer NOT NULL,
	CONSTRAINT `fk_lesson_gap_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
ALTER TABLE `lesson` ADD `gap` text;--> statement-breakpoint
CREATE UNIQUE INDEX `lesson_gap_key_idx` ON `lesson_gap` (`user_id`,`bot_id`,`key`);