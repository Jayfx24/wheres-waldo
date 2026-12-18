//

import z from "zod";

export const Scene = z.object({
  id: z.number(),
  title: z.string(),
  imgUrl: z.string(),
});

export type ScenePayload = z.infer<typeof Scene>;

export const Timer = z.object({
  id: z.uuid(),
  startedAt: z.date(),
  sceneId: Scene.shape.id,
  endedAt: z.date().nullable(),
  elapsedMs: z.number(),
  completedCount: z.number()
});

export type TimerPayload = z.infer<typeof Timer>;


export const StartTimer = Timer.pick({ id: true, startedAt: true });
export const EndTimer = Timer.pick({ id: true, endedAt: true, elapsedMs:true });
export type EndTimerPayload = z.infer<typeof EndTimer>;


export const CharacterCoordinates = z.object({
  // id: z.number(),
  xCor: z.number().min(0).max(1),
  yCor: z.number().min(0).max(1),
  radius: z.number().min(0).max(1),
  timerId: Timer.shape.id
});

export type CharacterCoordinatesPayload = z.infer<typeof CharacterCoordinates>;





export type StartTimerPayload = z.infer<typeof StartTimer>;

export const Character = z.object({
  id: z.number(),

  name: z.string(),
  imgUrl: z.string(),
});

export type CharacterPayload = z.infer<typeof Character>;

export const SceneWithCharacter = Scene.extend({
  character: Character.array(),
  
});
export type SceneWithCharacterPayload = z.infer<typeof SceneWithCharacter>;

export const SceneWithCharacterAndTimer = Scene.extend({
  character: Character.array(),
  timer : StartTimer
});
export type SceneWithCharacterAndTimerPayload = z.infer<typeof SceneWithCharacterAndTimer>;




export const EndGame = z.object({
  gameOver: z.boolean(),
  timer: Timer
})

export type EndGamePayload = z.infer<typeof EndGame>


// export interface ApiResponse<T> {
//   success: boolean;
//   data?: T;
//   error?: {
//     message: string;
//     code: string;
//     details?: unknown;
//   };
// }
