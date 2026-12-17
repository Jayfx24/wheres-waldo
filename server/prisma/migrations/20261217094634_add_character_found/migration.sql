-- CreateTable
CREATE TABLE "CharacterFound" (
    "id" TEXT NOT NULL,
    "timerId" TEXT NOT NULL,
    "characterId" INTEGER NOT NULL,
    "foundAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CharacterFound_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "CharacterFound" ADD CONSTRAINT "CharacterFound_timerId_fkey" FOREIGN KEY ("timerId") REFERENCES "Timer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CharacterFound" ADD CONSTRAINT "CharacterFound_characterId_fkey" FOREIGN KEY ("characterId") REFERENCES "Character"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
