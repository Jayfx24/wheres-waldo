import type { CharacterCoordinatesPayload } from "@waldo/shared";

export type GameCoordinate = Omit<CharacterCoordinatesPayload, "radius">;

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code: string;
    details?: unknown;
  };
}
