import { useEffect, useState } from "react";
import { useGame } from "../../context/GameProvider";
import { formatMsToMinutesAndSeconds } from "../../utils";

// TODO: MOVE TO UTILS

export function Timer() {
  const { timer, isGameOver } = useGame();

  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (isGameOver) return;
    const interval = setInterval(() => {
      setElapsed(performance.now() - timer);
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [setElapsed, timer, isGameOver]);

  return <span>{formatMsToMinutesAndSeconds(elapsed)}</span>;
}
