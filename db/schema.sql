create table "user" ("id" text not null primary key, "name" text not null, "email" text not null unique, "emailVerified" boolean not null, "image" text, "createdAt" timestamptz default CURRENT_TIMESTAMP not null, "updatedAt" timestamptz default CURRENT_TIMESTAMP not null);

create table "session" ("id" text not null primary key, "expiresAt" timestamptz not null, "token" text not null unique, "createdAt" timestamptz default CURRENT_TIMESTAMP not null, "updatedAt" timestamptz not null, "ipAddress" text, "userAgent" text, "userId" text not null references "user" ("id") on delete cascade);

create table "account" ("id" text not null primary key, "accountId" text not null, "providerId" text not null, "userId" text not null references "user" ("id") on delete cascade, "accessToken" text, "refreshToken" text, "idToken" text, "accessTokenExpiresAt" timestamptz, "refreshTokenExpiresAt" timestamptz, "scope" text, "password" text, "createdAt" timestamptz default CURRENT_TIMESTAMP not null, "updatedAt" timestamptz not null);

create table "verification" ("id" text not null primary key, "identifier" text not null, "value" text not null, "expiresAt" timestamptz not null, "createdAt" timestamptz default CURRENT_TIMESTAMP not null, "updatedAt" timestamptz default CURRENT_TIMESTAMP not null);

create index "session_userId_idx" on "session" ("userId");

create index "account_userId_idx" on "account" ("userId");

create index "verification_identifier_idx" on "verification" ("identifier");

CREATE TABLE cards (
  slug VARCHAR(12) PRIMARY KEY,
  sender_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  recipient_name VARCHAR(60) NOT NULL,
  message TEXT NOT NULL,
  arcade_mode VARCHAR(10) NOT NULL,
  secret_message TEXT NOT NULL DEFAULT '',
  pin_hash TEXT,
  pin_fail INT NOT NULL DEFAULT 0,
  pin_locked_until TIMESTAMPTZ,
  opened_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT now() + interval '90 days'
);
CREATE INDEX cards_sender ON cards(sender_id, created_at);
CREATE TABLE blocked (user_id TEXT PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE);
CREATE TABLE reports (id SERIAL PRIMARY KEY, slug VARCHAR(12) NOT NULL REFERENCES cards(slug) ON DELETE CASCADE, reason VARCHAR(200) NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS profiles (user_id TEXT PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE, nickname VARCHAR(30) NOT NULL, gender VARCHAR(1) NOT NULL CHECK (gender IN ('L','P','X')));
ALTER TABLE cards ADD COLUMN IF NOT EXISTS closing VARCHAR(40) NOT NULL DEFAULT 'Dengan sayang';
