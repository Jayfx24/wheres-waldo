//

import z from "zod";

export const CharacterCoordinates = z.object({
  // id: z.number(),
  xCor: z.number().min(0).max(1),
  yCor: z.number().min(0).max(1),
  radius: z.number().min(0).max(1),
});

export type CharacterCoordinatesPayload = z.infer<typeof CharacterCoordinates>;

export const Scene = z.object({
  id: z.number(),
  title: z.string(),
  imgUrl: z.string(),
});

export type ScenePayload = z.infer<typeof Scene>;

export const Timer = z.object({
  id: z.uuid(),
  startedAt: z.date(),
  sceneId: Scene.pick({ id: true }),
  endedAt: z.date().nullable(),
});

export const StartTimer = Timer.omit({ endedAt: true, sceneId: true });


export type StartTimerPayload = z.infer<typeof StartTimer>;

export const Character = z.object({
  id: z.number(),

  name: z.string(),
  imgUrl: z.string(),
});

export type CharacterPayload = z.infer<typeof Character>;

export const SceneWithCharacter = Scene.extend({
  character: Character.array(),
  timer : StartTimer
});
export type SceneWithCharacterPayload = z.infer<typeof SceneWithCharacter>;

// export interface ApiResponse<T> {
//   success: boolean;
//   data?: T;
//   error?: {
//     message: string;
//     code: string;
//     details?: unknown;
//   };
// }
