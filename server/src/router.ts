import { Router } from "express";
import { getScenes, getScene, validateCoordinate } from "./controller.ts";

const router = Router();

router.get("/scenes", getScenes);
router.get("/scene/:id", getScene);
router.post("/scene/:id/:characterId", validateCoordinate)

export default router
