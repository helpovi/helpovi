CREATE TABLE `open_browser` (
	`bot_id` text PRIMARY KEY,
	`since` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL
);
