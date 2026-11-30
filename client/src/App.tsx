import { Outlet, useLocation, useRouteLoaderData } from "react-router";
import "./App.css";
import { useEffect, useState } from "react";
import type { CharacterProps } from "./types";
import { GameContext } from "./context/GameProvider";

function App() {
  const [isActive, setIsActive] = useState(false);
  const [characters, setCharacters] = useState<CharacterProps[]>([]); // AN ARRAY OF OBJECT
  const location = useLocation();
  const charactersData = useRouteLoaderData<CharacterProps[]>("play");

  useEffect(() => {
    const handleActive = () => {
      setIsActive(location.pathname.startsWith("/play"));
      if (charactersData) setCharacters(charactersData);
      console.log(charactersData)
    };

    handleActive();
  }, [location.pathname, charactersData]);

  return (
    <GameContext value={{ isActive, setIsActive, setCharacters, characters }}>
      <>
        <header className="container flex a-center btw py-4 ">
          <div>Logo</div>
          {isActive && (
            <div className="flex a-center gap-4">
              <div className="flex a-center gap-3" >
                {characters?.map((avatar) => (
                  <div key={avatar.id} className="flex a-center flex-y">
                    <img
                      src={avatar.url}
                      alt={avatar.name}
                      className="avatar"
                    />
                    <span>{avatar.name}</span>
                  </div>
                ))}
              </div>
              <span>Timer</span>
            </div>
          )}
        </header>
        <main>
          <Outlet />
        </main>
      </>
    </GameContext>
  );
}
export default App;
