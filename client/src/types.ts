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
  id: CharacterProps["id"];
  coordinate: Coordinate;
}[];

export type Coordinate = { x: number; y: number };
