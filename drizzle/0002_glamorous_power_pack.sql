CREATE INDEX `inquiries_email_created_at_idx` ON `inquiries` (`email`,`created_at`);--> statement-breakpoint
CREATE INDEX `inquiries_status_created_at_idx` ON `inquiries` (`status`,`created_at`);--> statement-breakpoint
CREATE INDEX `site_visits_created_at_idx` ON `site_visits` (`created_at`);