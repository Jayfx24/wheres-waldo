//

import z from "zod";

export const CharacterCoordinates = z.object({
  // id: z.number(),
  xCor: z.number().min(0).max(1),
  yCor: z.number().min(0).max(1),
  radius: z.number().min(0).max(1),
});

export type CharacterCoordinatesPayload = z.infer<typeof CharacterCoordinates>;
