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
  status: z.enum(["ACTIVE", "COMPLETED", "EXPIRED"]),
});

export type TimerPayload = z.infer<typeof Timer>;

export const StartTimer = Timer.pick({ id: true, startedAt: true });
export const EndTimer = Timer.pick({
  id: true,
  endedAt: true,
  elapsedMs: true,
  status: true
});
export type EndTimerPayload = z.infer<typeof EndTimer>;

export const Leaderboard = z.object({
  id: z.uuid(),
  sceneId: Scene.shape.id,
  username: z.string(),
  elapsedMs: z.number(),
  completedAt: z.date()
});

export const CreateLeaderboard = Leaderboard.pick({username:true});
export const CreateLeaderboardServer = Leaderboard.omit({id:true, completedAt:true});

export type LeaderboardPayload= z.infer<typeof Leaderboard>
export type CreateLeaderboardPayload= z.infer<typeof CreateLeaderboard>
export type CreateLeaderboardServerPayload= z.infer<typeof CreateLeaderboardServer>



export const CharacterCoordinates = z.object({
  // id: z.number(),
  xCor: z.number().min(0).max(1),
  yCor: z.number().min(0).max(1),
  radius: z.number().min(0).max(1),
  timerId: Timer.shape.id,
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
  timer: StartTimer,
  // leaderboard:Leaderboard.array()
});
export type SceneWithCharacterAndTimerPayload = z.infer<
  typeof SceneWithCharacterAndTimer
>;

export const EndGame = z.object({
  gameOver: z.boolean(),
  timer: Timer,
});

export type EndGamePayload = z.infer<typeof EndGame>;

// export interface ApiResponse<T> {
//   success: boolean;
//   data?: T;
//   error?: {
//     message: string;
//     code: string;
//     details?: unknown;
//   };
// }

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code: string;
    details?: unknown;
  };
}
