import type {
  CharacterPayload,
  EndTimerPayload,
  ScenePayload,
  SceneWithCharacterPayload,
  TimerPayload,
} from "@waldo/shared";
import { prisma } from "./lib/prisma.ts";

const getScenes = async () => {
  return await prisma.scene.findMany();
};

const getScene = async (id: number) : Promise<SceneWithCharacterPayload | null> => {
  return await prisma.scene.findUnique({
    where: { id },

    include: {
      character: {
        omit: {
          sceneId: true,
        },
      },
    },
  });
};

//
const getCoordinates = async (id: number) => {
  return await prisma.character.findUnique({
    where: { id },
    select: {
      xCor: true,
      yCor: true,
    },
  });
};

const startTimer = async (sceneId: ScenePayload["id"]) => {
  return await prisma.timer.create({
    data: {
      sceneId,
      startedAt: new Date(),
    },
    omit: {
      endedAt: true,
      sceneId: true,
    },
  });
};

const endTimer = async ({ id, elapsedMs, endedAt }: EndTimerPayload) => {
  return await prisma.timer.update({
    where: {
      id,
    },
    data: {
      elapsedMs,
      endedAt,
    },
  });
};

const getTimer = async (id: TimerPayload["id"]) => {
  return await prisma.timer.findUnique({
    where: {
      id,
    },
  });
};
const found = async ({
  characterId,
  timerId,
}: {
  characterId: CharacterPayload["id"];
  timerId: TimerPayload["id"];
}) => {
  // prisma transcation to check if it exists
  await prisma.$transaction(async (tx) => {
    const existing = await tx.characterFound.findUnique({
      where: {
        timerId_characterId: {
          timerId,
          characterId,
        },
      },
    });
    if (existing) {
      throw new Error("timerId and characterId already exists for this scene");
    }

   await tx.characterFound.create({ data: { timerId, characterId } });
  
  });
};

const timerFoundCount = async (timerId: TimerPayload["id"]) => {
  return await prisma.characterFound.count({ where: { timerId } });
};

const timerFound = async (timerId: TimerPayload["id"]) => {
  return await prisma.characterFound.findMany({ where: { timerId } });
};
const sceneCharactersCount = async (sceneId: ScenePayload["id"]) => {
  return await prisma.character.count({ where: { sceneId } });
};


export const gameService = {
  getScene,
  getScenes,
  getCoordinates,
  getTimer,
  startTimer,
  endTimer,
  found,
  timerFoundCount,
  timerFound,
  sceneCharactersCount,
};
