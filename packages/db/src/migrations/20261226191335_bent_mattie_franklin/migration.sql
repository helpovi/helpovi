CREATE TABLE `chat_learned` (
	`id` text PRIMARY KEY,
	`bot_id` text NOT NULL,
	`topic` text,
	`text` text NOT NULL,
	`at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `chat_learned_chat_idx` ON `chat_learned` (`bot_id`,`topic`,`at`);