import type { CharacterCoordinatesPayload } from "@waldo/shared";
import type { GameCoordinate } from "../types.ts";

export const inRange = (
  coors: Omit<GameCoordinate, "timerId">,
  playerCoors: Omit<CharacterCoordinatesPayload, "timerId">,
) => {
  const a = playerCoors.xCor - coors.xCor;
  const b = playerCoors.yCor - coors.yCor;

  const distance = Math.hypot(a, b);
  const withInRange = distance <= playerCoors.radius;

  return withInRange;
};
