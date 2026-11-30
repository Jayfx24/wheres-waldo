import { useLocation } from "react-router";
import type { sceneProps } from "../../types";
import styles from "./display.module.css";
import { useRef, useState } from "react";
import { DropMenu } from "../../components/dropmenu/drop-menu";

export function Display() {
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [targetCoordinate, setTargetCoordinate] = useState({ x: 0, y: 0 });
  const [dropMenuCoordinate, setDropMenuCoordinate] = useState({ x: 0, y: 0 });
  const [visibility, setVisibility] = useState(false);

  const location = useLocation();
  const scene = location.state?.scene as sceneProps | undefined;
  const sceneRef = useRef<HTMLImageElement | null>(null);
  const targetRef = useRef<HTMLSpanElement | null>(null);
  const circleSize = 50;
  // coordinate relative to the image
  const handleCoordinate = (e: React.MouseEvent<HTMLImageElement>) => {
    console.log(rect);

    if (!rect) throw new Error("bounding cors needed");

    const x = e.clientX - rect.x;
    const y = e.clientY - rect.y;

    const centerX = x - circleSize / 2;
    const centerY = y - circleSize / 2;

    const targetX = x + circleSize / 2;
    const targetY = y + circleSize / 5;

    setTargetCoordinate({ x: centerX, y: centerY });

    const circleCoordinate = targetRef.current?.getBoundingClientRect();
    if (circleCoordinate) {
    }
    // TODO: if too close to the edge of the screen flip the x-cor of the dropdown
    setDropMenuCoordinate({ x: targetX, y: targetY });
    setVisibility(true);

    return;
  };

  const onConfirm = () => {
    // if the coors === recorded on server
  };
  const boundingBox = () => {
    if (sceneRef.current) {
      setRect(sceneRef.current.getBoundingClientRect());
    }
  };

  return (
    <section>
      <div className={styles.base}>
        {visibility && (
          <div className="">
            <span
              className={styles.circle}
              ref={targetRef}
              style={{
                left: targetCoordinate.x,
                top: targetCoordinate.y,
              }}
            ></span>
            {<DropMenu positioning={dropMenuCoordinate} />}
          </div>
        )}
        <div className="">
          <img
            src={scene?.url}
            alt={scene?.title}
            className={styles.scene}
            onClick={handleCoordinate}
            onClickCapture={boundingBox}
            ref={sceneRef}
          />
        </div>
      </div>
    </section>
  );
}
