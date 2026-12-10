import { Outlet, useLocation, useRouteLoaderData } from "react-router";
import "./App.css";
import { useEffect, useState } from "react";
import type { CharacterProps, SelectedCharactersProps } from "./types";
import { GameContext } from "./context/GameProvider";
import { Header } from "./components/header/header";
import type { CharacterPayload, SceneWithCharacterPayload } from "@waldo/shared";

function App() {
  const [isActive, setIsActive] = useState(false);
  const [characters, setCharacters] = useState<CharacterPayload[]>([]); // AN ARRAY OF OBJECT
  const [selectedCharacters, setSelectedCharacters] =
    useState<SelectedCharactersProps>([]);
  const location = useLocation();
  const charactersData = useRouteLoaderData<SceneWithCharacterPayload>("play");

  useEffect(() => {
    const handleActive = () => {
      setIsActive(location.pathname.startsWith("/play"));
      if (charactersData) setCharacters(charactersData.character);
      console.log(charactersData);
    };

    handleActive();
  }, [location.pathname, charactersData]);

  return (
    <GameContext
      value={{
        isActive,
        setIsActive,
        setCharacters,
        characters,
        selectedCharacters,
        setSelectedCharacters,
      }}
    >
      <>
        <Header />
        <main>
          <Outlet />
        </main>
      </>
    </GameContext>
  );
}
export default App;
