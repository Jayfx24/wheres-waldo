import type { Request, Response } from "express";
import { gameService } from "./service.js";
import type { CharacterCoordinatesPayload } from "@waldo/shared";
import { inRange } from "./lib/utils.ts";

export async function getScenes(req: Request, res: Response) {
  // prefer thumbnail
  const scenes = await gameService.getScenes();
  return res.json(scenes);
}

export async function getScene(req: Request, res: Response) {
  // prefer thumbnail
  const id = Number(req.params.id);
  if (!id) throw new Error("sceneId must be included");

  const scene = await gameService.getScene(id);

  return res.json(scene);
}

export async function validateCoordinate(req: Request, res: Response) {
  // prefer thumbnail
  const id = Number(req.params.id);
  const characterId = Number(req.params.characterId);

  if (!id || !characterId)
    throw new Error("sceneId and characterId must be included");

  const body = req.body as CharacterCoordinatesPayload;
  const coordinates = await gameService.getCoordinates(characterId);

  if (!coordinates) throw new Error("CharacterId invalid");
  const isRange = inRange(coordinates, body);

  console.log("at send")
  const data = isRange
    ? {
        success: true,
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
 return res.json(data)
}
