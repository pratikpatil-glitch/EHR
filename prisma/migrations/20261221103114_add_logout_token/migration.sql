-- CreateTable
CREATE TABLE "LoggedOutToken" (
    "id" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LoggedOutToken_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "LoggedOutToken_tokenHash_key" ON "LoggedOutToken"("tokenHash");

-- CreateIndex
CREATE INDEX "LoggedOutToken_expiresAt_idx" ON "LoggedOutToken"("expiresAt");
