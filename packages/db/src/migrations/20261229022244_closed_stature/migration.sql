CREATE TABLE `new_bot_plugin` (
	`name` text PRIMARY KEY,
	`set_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`set_by` text
);
