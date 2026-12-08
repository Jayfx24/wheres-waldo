import { Router } from "express";
import { getScenes, getScene, validateCoordinate } from "./controller.ts";
import  { CharacterCoordinates } from "@waldo/shared";
import { validate } from "./validate.ts";
const router = Router();

router.get("/scenes", getScenes);
router.get("/scene/:id", getScene);
router.post("/scene/:id/:characterId",validate(CharacterCoordinates), validateCoordinate);

export default router;
