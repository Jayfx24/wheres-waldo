import { useEffect, useState } from "react";
import { useGame } from "../../context/GameProvider";

// TODO: MOVE TO UTILS
const formatMsToMinutesAndSeconds = (ms: number) => {
  const ts = Math.floor(ms / 1000);
  const sec = ts % 60;
  const min = Math.floor(ts / 60);

  const formattedSeconds = String(sec).padStart(2, "0");
  const formattedMinutes = String(min).padStart(2, "0");
  return formattedMinutes + ":" + formattedSeconds;
};
export function Timer() {
  const { timer } = useGame();

  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {
      setElapsed(performance.now() - timer);
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [setElapsed, timer]);

  return <span>{formatMsToMinutesAndSeconds(elapsed)}</span>;
}
