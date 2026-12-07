import type { Request, Response } from "express";
import { gameService } from "./service.js";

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

  if (!id || !characterId) throw new Error("sceneId and characterId must be included");

  const _coordinates = await gameService.getCoordinates(characterId);
  const _body = req.body;
  return res.json("scenes");
}
