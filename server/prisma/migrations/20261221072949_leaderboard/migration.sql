/*
  Warnings:

  - You are about to drop the column `completedCount` on the `Timer` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "Status" AS ENUM ('ACTIVE', 'COMPLETED', 'EXPIRED');

-- AlterTable
ALTER TABLE "Timer" DROP COLUMN "completedCount",
ADD COLUMN     "status" "Status" NOT NULL DEFAULT 'ACTIVE';

-- CreateTable
CREATE TABLE "Leaderboard" (
    "id" TEXT NOT NULL,
    "sceneId" INTEGER NOT NULL,
    "elapsedMs" INTEGER NOT NULL,
    "username" TEXT NOT NULL,
    "completedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Leaderboard_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Leaderboard_sceneId_username_key" ON "Leaderboard"("sceneId", "username");
