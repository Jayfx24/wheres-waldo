/*
  Warnings:

  - Made the column `startedAt` on table `Timer` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Timer" ALTER COLUMN "startedAt" SET NOT NULL;
