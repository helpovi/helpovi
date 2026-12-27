CREATE TABLE `server_beat` (
	`id` text PRIMARY KEY,
	`at` integer NOT NULL,
	`reached_at` integer
);
--> statement-breakpoint
CREATE TABLE `server_outage` (
	`id` text PRIMARY KEY,
	`kind` text NOT NULL,
	`started_at` integer NOT NULL,
	`ended_at` integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE `notification_setting` ADD `server_off` integer DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `notification_setting` ADD `outages_seen_at` integer;--> statement-breakpoint
CREATE INDEX `server_outage_endedAt_idx` ON `server_outage` (`ended_at`);