import { Router } from "express";
import {
  getScenes,
  getScene,
  validateCoordinate,
  gameOver,
  leaderboard,
  postLeaderboard
} from "./controller.ts";
import { CharacterCoordinates, CreateLeaderboard } from "@waldo/shared";
import { validate } from "./validate.ts";
const router = Router();

router.get("/scenes", getScenes);
router.get("/scenes/:id/leaderboard", leaderboard);
router.post("/scenes/:timerId/leaderboard",validate(CreateLeaderboard),
   postLeaderboard);
router.get("/scenes/:id", getScene);
router.post(
  "/scenes/:id/game/:characterId",
  validate(CharacterCoordinates),
  validateCoordinate,
);
router.post("/scenes/:id/end/:timerId", gameOver);

export default router;
