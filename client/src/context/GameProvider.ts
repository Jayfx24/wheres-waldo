import { createContext, useContext } from "react";
import type { CharacterProps, SelectedCharactersProps } from "../types";
import type { CharacterPayload } from "@waldo/shared";

export type GameContextProps = {
  isActive: boolean;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  setCharacters: React.Dispatch<React.SetStateAction<CharacterPayload[]>>;
  characters: CharacterPayload[];
  selectedCharacters: SelectedCharactersProps;
  setSelectedCharacters: React.Dispatch<
    React.SetStateAction<SelectedCharactersProps>
  >;
  setTimer: (value: number) => void;
  timer: number;
  setIsGameOver: (value: boolean) => void;
  isGameOver: boolean
  handleRestart: () => void

  // setSeconds: (value: number) => void;
  // setMinutes: (value: number) => void;
  // seconds: number;
  // minutes: number;
};
export const GameContext = createContext<GameContextProps | null>({
  isActive: false,
  setIsActive: () => {},
  setCharacters: () => {},
  characters: [],
  selectedCharacters: [],
  setSelectedCharacters: () => {},
  setTimer: () => {},
  timer: 0,
  setIsGameOver: () => {},
  isGameOver: false,
  handleRestart: () => {},
});

export function useGame() {
  const context = useContext(GameContext);

  if (!context) throw new Error("Game context needed!");

  return context;
}
