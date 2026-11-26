import { useEffect, useState } from "react";

export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) =>
      setPosition({ x: e.clientX, y: e.clientY });

    window.addEventListener("click", updateMousePosition);

    return () => {
      window.removeEventListener("click", updateMousePosition);
    };
  }, []);

  return { position, setPosition };
}
