import type { Request, Response } from "express";
import { gameService } from "./service.js";
import type {
  ApiResponse,
  CharacterCoordinatesPayload,
  EndGamePayload,
  ScenePayload,
  SceneWithCharacterPayload,
  TimerPayload,
} from "@waldo/shared";
import { inRange } from "./lib/utils.ts";
import { prisma } from "./lib/prisma.ts";

function sendSuccess<T>(res: Response<ApiResponse<T>>, data: T, status = 200) {
  return res.status(status).json({
    success: true,
    data,
  });
}

function sendError(
  res: Response<ApiResponse<never>>,
  message: string,
  code = "INTERNAL_ERROR",
  status = 500,
  details?: unknown,
) {
  return res.status(status).json({
    success: false,
    error: {
      message,
      code,
      details,
    },
  });
}

export async function getScenes(
  req: Request,
  res: Response<ApiResponse<ScenePayload[]>>,
) {
  // prefer thumbnail
  const scenes = await gameService.getScenes();
  return sendSuccess(res, scenes);
}

export async function getScene(
  req: Request,
  res: Response<ApiResponse<SceneWithCharacterPayload | null>>,
) {
  // prefer thumbnail
  const id = Number(req.params.id);
  if (!id) throw new Error("sceneId must be included");

  const scene = await gameService.getScene(id);

  if (!scene) return sendError(res, "Scene not found", "SCENE_NOT_FOUND", 404);

  // save startId and start time in memory
  const timer = await gameService.startTimer(scene.id);

  return sendSuccess(res, { ...scene, timer });
}

export async function validateCoordinate(req: Request, res: Response) {
  // prefer thumbnail
  const id = Number(req.params.id);
  const characterId = Number(req.params.characterId);

  if (!id || !characterId)
    throw new Error("sceneId and characterId must be included");

  const { timerId, ...body } = req.body as CharacterCoordinatesPayload;
  const coordinates = await gameService.getCoordinates(characterId);

  if (!coordinates) throw new Error("CharacterId invalid");
  const isRange = inRange(coordinates, body);

  if (isRange) {
    await gameService.found({ characterId, timerId });
   console.log({characterId, timerId})
    // throws if existing
  }

  console.log({ isRange, coordinates, characterId });

  const data = isRange
    ? {
        data: {
          isCorrect: true,
        },
      }
    : {
        success: true,
        data: {
          isCorrect: false,
          message: "Incorrect response",
        },
      };
  return res.json(data);
}

export async function gameOver(req: Request, res: Response<EndGamePayload>) {
  const id = Number(req.params.id);
  const timerId = req.params.timerId as TimerPayload["id"];

  if (!id || !timerId) throw new Error("sceneId and timerId must be included");
  const timer = await gameService.getTimer(timerId); // TODO: add status to timer and check if not completed

  if (!timer) throw new Error("Timer not found");

    
  const f = await gameService.timerFound(timerId)
  console.log({f})
  const [tCount, SCount] = await Promise.all([
    gameService.timerFoundCount(timerId),
    gameService.sceneCharactersCount(id),
  ]);

  console.log({tCount,SCount})
  if (tCount === SCount) {
    // end timer

    const endedAt = new Date();
    const elapsedMs = endedAt.getTime() - new Date(timer.startedAt).getTime();
    const updatedTimer = await gameService.endTimer({
      id: timerId,
      endedAt,
      elapsedMs,
    });
    return sendSuccess(res, {
      gameOver: true,
      timer: updatedTimer,
    });
  } else {
    return sendSuccess(res, {
      gameOver: false,
      timer,
    });
  }
}
