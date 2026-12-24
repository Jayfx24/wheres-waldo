import type {
  CharacterPayload,
  CreateLeaderboardServerPayload,
  EndTimerPayload,
  // LeaderboardPayload,
  ScenePayload,
  SceneWithCharacterPayload,
  TimerPayload,
} from "@waldo/shared";
import { prisma } from "./lib/prisma.ts";

const getScenes = async () => {
  return await prisma.scene.findMany();
};

const getScene = async (
  id: number,
): Promise<SceneWithCharacterPayload | null> => {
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

const endTimer = async ({
  id,
  elapsedMs,
  endedAt,
  status,
}: EndTimerPayload) => {
  return await prisma.timer.update({
    where: {
      id,
    },
    data: {
      elapsedMs,
      endedAt,
      status,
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
const addTimer = async ({
  characterId,
  timerId,
}: {
  characterId: CharacterPayload["id"];
  timerId: TimerPayload["id"];
}) => {
  // prisma transcation to check if it exists
  await prisma.$transaction(async (tx) => {
    await tx.characterFound.create({ data: { timerId, characterId } });
  });
};

const characterAlreadyExists = async ({
  characterId,
  timerId,
}: {
  characterId: CharacterPayload["id"];
  timerId: TimerPayload["id"];
}) => {
  return await prisma.characterFound.findUnique({
    where: {
      timerId_characterId: {
        timerId,
        characterId,
      },
    },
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

const getLeaderboard = async (sceneId: ScenePayload["id"]) => {
  return await prisma.leaderboard.findMany({
    where: {
      sceneId,
    },
    orderBy: {
      elapsedMs: "asc",
    },
  });
};

// leader board
const postLeaderboard = async (data: CreateLeaderboardServerPayload) => {
  return await prisma.$transaction(async (tx) => {
    const l = await tx.leaderboard.create({ data });
    return await tx.leaderboard.findMany({
      where: { sceneId: l.sceneId },
      orderBy: {
        elapsedMs: "asc",
      },
      take: 5,
    });
  });
};
export const gameService = {
  getScene,
  getScenes,
  getCoordinates,
  getLeaderboard,
  postLeaderboard,
  getTimer,
  startTimer,
  endTimer,
  addTimer,
  characterAlreadyExists,
  timerFoundCount,
  timerFound,
  sceneCharactersCount,
};
