-- Invalidates JWTs issued before account identity changes (e.g. verified Google linking).
ALTER TABLE "User"
ADD COLUMN "authVersion" INTEGER NOT NULL DEFAULT 0;
