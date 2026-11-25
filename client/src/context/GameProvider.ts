import { createContext, useContext } from "react";
import type { CharacterProps } from "../types";

export type GameContextProps = {
  isActive: boolean;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  setCharacters: React.Dispatch<React.SetStateAction<CharacterProps[]>>;
};
export const GameContext = createContext<GameContextProps | null>({
  isActive: false,
  setIsActive: () => {},
  setCharacters: () => {},
});

export function useGame() {
  const context = useContext(GameContext);

  if (!context) throw new Error("Game context needed!");

  return context;
}
