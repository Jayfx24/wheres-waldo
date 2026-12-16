import type { ScenePayload } from "@waldo/shared";
import { prisma } from "./lib/prisma.ts";

const getScenes = async () => {
  return await prisma.scene.findMany();
};

const getScene = async (id: number) => {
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

const startTimer = async (id: ScenePayload["id"]) => {
  return await prisma.timer.create({
    data: {
      sceneId: id,
      startedAt: new Date(),
    },
    omit: {
      endedAt: true,
      sceneId: true,
    },
  });
};
export const gameService = {
  getScene,
  getScenes,
  getCoordinates,
  startTimer,
};
