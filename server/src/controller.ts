import type { Request, Response } from "express";
import { gameService } from "./service.js";
import type {
  ApiResponse,
  CharacterCoordinatesPayload,
  CreateLeaderboardPayload,
  EndGamePayload,
  LeaderboardPayload,
  ScenePayload,
  SceneWithCharacterPayload,
  TimerPayload,
} from "@waldo/shared";
import { inRange } from "./lib/utils.ts";
;
import { CustomError, NotFoundError } from "./Error.ts";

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
  if (!id)
    throw new CustomError("sceneId must be included", 400, "BAD_REQUEST");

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
    throw new CustomError(
      "sceneId and characterId must be included",
      400,
      "BAD_REQUEST",
    );

  const { timerId, ...body } = req.body as CharacterCoordinatesPayload;
  const coordinates = await gameService.getCoordinates(characterId);

  const existing = await gameService.characterAlreadyExists({ characterId, timerId }); // throws if already exist
  if (existing?.foundAt) {
    
      throw new CustomError(
        "timerId and characterId already exists for this scene",
        409,
        "ALREADY_EXISTS",
      );
    }
  if (!coordinates) throw new NotFoundError("Character coordinates not found");
  const isRange = inRange(coordinates, body);

  if (isRange) {
    await gameService.addTimer({ characterId, timerId });
 
    // throws if existing
  }

  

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

export async function gameOver(req: Request, res: Response<ApiResponse<EndGamePayload>>) {
  const id = Number(req.params.id);
  const timerId = req.params.timerId as TimerPayload["id"];

  if (!id || !timerId)
    throw new CustomError(
      "sceneId and timerId must be included",
      400,
      "BAD_REQUEST",
    );

  const timer = await gameService.getTimer(timerId); // TODO: add status to timer and check if not completed

  if (!timer) throw new NotFoundError("Timer not found");
  if (timer.endedAt || timer.elapsedMs)
    throw new CustomError("Timer completed already", 409, "ALREADY_EXISTS");

  // confirm completion
  const [tCount, SCount] = await Promise.all([
    gameService.timerFoundCount(timerId),
    gameService.sceneCharactersCount(id),
  ]);

  
  if (tCount === SCount) {
    // end timer

    const endedAt = new Date();
    const elapsedMs = endedAt.getTime() - new Date(timer.startedAt).getTime();
    const updatedTimer = await gameService.endTimer({
      id: timerId,
      endedAt,
      elapsedMs,
      status: "COMPLETED"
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

export async function leaderboard(
  req: Request,
  res: Response<ApiResponse<LeaderboardPayload[]>>,
) {
  const sceneId = Number(req.params.id);

  const leaderboard = await gameService.getLeaderboard(sceneId);

  if (!leaderboard) throw new NotFoundError("Leaderboard not found");
  return sendSuccess(res, leaderboard);
}

export async function postLeaderboard(
  req: Request<{ timerId: TimerPayload["id"] }, {}, CreateLeaderboardPayload>,
  res: Response<ApiResponse<LeaderboardPayload[]>>,
) {
  const timer = await gameService.getTimer(req.params.timerId);
  if (!timer ) throw new NotFoundError("Session not found");
 
  if (timer.status !== "COMPLETED") throw new CustomError("Session not completed",403,"PENDING_SESSION");

  const payload = {
    sceneId: timer.sceneId,
    elapsedMs: timer.elapsedMs,
    username: req.body.username,
  };

  const data = await gameService.postLeaderboard(payload);
  // const await gameService.getLeaderboard(timer.sceneId)

  return sendSuccess(res, data);
}
