CREATE TABLE members (id TEXT PRIMARY KEY, rev INTEGER DEFAULT 0, nick TEXT DEFAULT '', locked INTEGER DEFAULT 0, visible INTEGER DEFAULT 0, points INTEGER DEFAULT 0, updated INTEGER DEFAULT 0);
--> statement-breakpoint
CREATE TABLE catalog (id TEXT PRIMARY KEY, payload TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE certificates (id TEXT PRIMARY KEY, person TEXT NOT NULL, owner TEXT NOT NULL UNIQUE, grade INTEGER NOT NULL, created INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE sessions (token TEXT PRIMARY KEY, owner TEXT NOT NULL, expiry INTEGER NOT NULL);
