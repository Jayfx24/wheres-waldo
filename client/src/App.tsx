import { Outlet, useLocation } from "react-router";
import "./App.css";
import { useEffect, useState } from "react";
import type { CharacterProps } from "./types";
import { GameContext } from "./context/GameProvider";

function App() {
  const [isActive, setIsActive] = useState(false);
  const [characters, setCharacters] = useState<CharacterProps[]>([]); // AN ARRAY OF OBJECT
  const location = useLocation();

  useEffect(() => {
    const handleActive = () => {
      setIsActive(location.pathname.startsWith("/play"));
    };

    handleActive();
  }, [location.pathname]);

  return (
    <GameContext value={{ isActive, setIsActive, setCharacters }}>
      <>
        <header className="container flex a-center btw py-4 ">
          <div>Logo</div>
          {isActive && (
            <div className="flex a-center gap-4">
              <span>
                characters
                {characters?.map((avatar) => (
                  <div className="" key={avatar.id}>
                    <img
                      src={avatar.url}
                      alt={avatar.name}
                      className="avatar"
                    />
                    <span>{avatar.name}</span>
                  </div>
                ))}
              </span>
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
