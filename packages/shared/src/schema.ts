//

import z from "zod";

export const CharacterCoordinates = z.object({
  id: z.number(),
  xCor: z.number(),
  yCor: z.number(),
});

export type CharacterCoordinatesPayload = z.infer<typeof CharacterCoordinates>;
