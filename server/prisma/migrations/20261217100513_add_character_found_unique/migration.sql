/*
  Warnings:

  - A unique constraint covering the columns `[timerId,characterId]` on the table `CharacterFound` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "CharacterFound_timerId_characterId_key" ON "CharacterFound"("timerId", "characterId");
