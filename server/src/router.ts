import { Router } from "express";
import { getScenes, getScene, validateCoordinate, gameOver } from "./controller.ts";
import  { CharacterCoordinates } from "@waldo/shared";
import { validate } from "./validate.ts";
const router = Router();

router.get("/scenes", getScenes);
router.get("/scenes/:id", getScene);
router.post("/scenes/:id/:characterId",validate(CharacterCoordinates), validateCoordinate);
router.post("/scenes/:id/:timerId",validate(CharacterCoordinates), gameOver);

export default router;
