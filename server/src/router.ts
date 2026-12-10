import { Router } from "express";
import { getScenes, getScene, validateCoordinate } from "./controller.ts";
import  { CharacterCoordinates } from "@waldo/shared";
import { validate } from "./validate.ts";
const router = Router();

router.get("/scenes", getScenes);
router.get("/scenes/:id", getScene);
router.post("/scenes/:id/:characterId",validate(CharacterCoordinates), validateCoordinate);

export default router;
