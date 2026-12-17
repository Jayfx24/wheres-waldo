-- AlterTable
ALTER TABLE "Timer" ADD COLUMN     "completedCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "elapsedMs" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE INDEX "Timer_sceneId_idx" ON "Timer"("sceneId");
