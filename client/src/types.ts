import type { CharacterCoordinatesPayload, CharacterPayload } from "@waldo/shared";

export type sceneProps = {
  id: string;
  url: string;
  title: string;
};

export type CharacterProps = {
  id: string;
  name: string;
  url: string;
};

export type SelectedCharactersProps = {
  id: CharacterPayload["id"];
  coordinate: Omit<CharacterCoordinatesPayload, "radius" | "timerId">;
}[];

export type Coordinate = { x: number; y: number };
