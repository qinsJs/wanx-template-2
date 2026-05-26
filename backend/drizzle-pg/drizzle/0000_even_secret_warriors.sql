CREATE TABLE "file_resources" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"type" text NOT NULL,
	"object_key" varchar(512) NOT NULL,
	"visibility" text NOT NULL,
	"scene" text NOT NULL,
	"provider" text NOT NULL,
	"status" text NOT NULL,
	"original_name" varchar(255) NOT NULL,
	"mime_type" varchar(127) NOT NULL,
	"size" bigint NOT NULL,
	"checksum" varchar(128),
	"etag" varchar(128),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "file_resources_object_key_unique" UNIQUE("object_key")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"avatar_resource_id" uuid,
	"nickname" varchar(64) NOT NULL,
	"email" varchar(255),
	"phone" varchar(32),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email"),
	CONSTRAINT "users_phone_unique" UNIQUE("phone")
);
--> statement-breakpoint
CREATE TABLE "auth_accounts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"account" varchar(64) NOT NULL,
	"password" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "auth_accounts_account_unique" UNIQUE("account")
);
--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_avatar_resource_id_file_resources_id_fk" FOREIGN KEY ("avatar_resource_id") REFERENCES "public"."file_resources"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auth_accounts" ADD CONSTRAINT "auth_accounts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "file_resources_checksum_idx" ON "file_resources" USING btree ("checksum");--> statement-breakpoint
CREATE INDEX "file_resources_status_idx" ON "file_resources" USING btree ("status");--> statement-breakpoint
CREATE INDEX "users_avatar_resource_id_idx" ON "users" USING btree ("avatar_resource_id");--> statement-breakpoint
CREATE INDEX "auth_accounts_user_id_idx" ON "auth_accounts" USING btree ("user_id");