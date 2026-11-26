import { useLocation } from "react-router";
import type { sceneProps } from "../../types";
import styles from "./display.module.css";
import { useRef, useState } from "react";

export function Display() {
  const [rect, setRect] = useState<DOMRect | null>(null);
  const location = useLocation();
  const scene = location.state?.scene as sceneProps | undefined;
  const sceneRef = useRef<HTMLImageElement | null>(null);
  // coordinate relative to the image
  const handleCoordinate = (e: React.MouseEvent<HTMLImageElement>) => {
    console.log(rect);

    if (!rect) throw new Error("bounding cors needed");

    console.log("coordinateX:", e.clientX - rect.x);
    console.log("coordinateY:", e.clientY - rect.y);
    return;
  };

  const boundingBox = () => {
    if (sceneRef.current) {
      setRect(sceneRef.current.getBoundingClientRect());
    }
  };

  return (
    <section className="display ">
      <div className="px-4 py-4">
        <img
          src={scene?.url}
          alt={scene?.title}
          className={styles.scene}
          onClick={handleCoordinate}
          onClickCapture={boundingBox}
          ref={sceneRef}
        />
      </div>
    </section>
  );
}
