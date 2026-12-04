import { createContext, useContext } from "react";
import type {
  CharacterProps,
  SelectedCharactersProps,
} from "../types";

export type GameContextProps = {
  isActive: boolean;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  setCharacters: React.Dispatch<React.SetStateAction<CharacterProps[]>>;
  characters: CharacterProps[];
  selectedCharacters: SelectedCharactersProps;
  setSelectedCharacters: React.Dispatch<
    React.SetStateAction<SelectedCharactersProps>
  >;
};
export const GameContext = createContext<GameContextProps | null>({
  isActive: false,
  setIsActive: () => {},
  setCharacters: () => {},
  characters: [],
  selectedCharacters: [],
  setSelectedCharacters: () => {},
});

export function useGame() {
  const context = useContext(GameContext);

  if (!context) throw new Error("Game context needed!");

  return context;
}
