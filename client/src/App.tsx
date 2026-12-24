import { Outlet, useLocation, useRouteLoaderData } from "react-router";
import "./App.css";
import { useEffect, useState } from "react";
import type { CharacterProps, SelectedCharactersProps } from "./types";
import { GameContext } from "./context/GameProvider";
import { Header } from "./components/header/header";
import { ToastProvider } from "./components/toast/ToastProvider";
import type {
  CharacterPayload,
  SceneWithCharacterPayload,
} from "@waldo/shared";
import { Toast } from "./components/toast/toast";
import type { ToastData } from "./components/toast/type";

function App() {
  const [isActive, setIsActive] = useState(false);
  const [characters, setCharacters] = useState<CharacterPayload[]>([]); // AN ARRAY OF OBJECT
  const [selectedCharacters, setSelectedCharacters] =
    useState<SelectedCharactersProps>([]);
  const location = useLocation();
  const [timer, setTimer] = useState(0); //ms
  const [isGameOver, setIsGameOver] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleActive = () => setIsActive(location.pathname.startsWith("/play"));

    handleActive()
  });
  useEffect(() => {
    if (!toast) return;

    const on = () => {
      setVisible(true);
    };

    on();
    const timeout = setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => clearTimeout(timeout);
  }, [toast]);

  function showToast(
    message: string,
    type: ToastData["type"] = "info",
    icon?: React.ReactNode,
  ) {
    setToast({
      id: crypto.randomUUID(),
      message,
      type,
      icon,
    });
  }

  const handleRestart = () => {
    setIsActive(false);
    setCharacters([]);
    setSelectedCharacters([]);
    setTimer(0);
    setIsGameOver(false);
  };
  // useEffect(() => {
  //   const handleActive = () => {
  //     setIsActive(location.pathname.startsWith("/play"));
  //   };

  //   handleActive();
  // }, [location.pathname]);

  return (
    <GameContext
      value={{
        isActive,
        setIsActive,
        setCharacters,
        characters,
        selectedCharacters,
        setSelectedCharacters,
        setTimer,
        timer,
        setIsGameOver,
        isGameOver,
        handleRestart,
      }}
    >
      <ToastProvider value={{ showToast }}>
        <Header />
        <main>
          <Outlet />
          <Toast toast={toast} visible={visible} />
        </main>
      </ToastProvider>
    </GameContext>
  );
}
export default App;
