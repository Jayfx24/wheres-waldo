import { useLocation } from "react-router";
import type { sceneProps } from "../../types";
import styles from "./display.module.css";
import { useEffect, useRef, useState } from "react";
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

  // coordinate relative to the image
  const handleCoordinate = (e: React.MouseEvent<HTMLImageElement>) => {
    console.log(rect);

    if (!rect) throw new Error("bounding cors needed");

    const targetCircle = targetRef.current;
    const scene = sceneRef.current;

    if (!targetCircle || !scene) return;
    const x = e.clientX - rect.x;
    const y = e.clientY - rect.y;

    const circleStyle = getComputedStyle(targetCircle);
    const sceneStyle = getComputedStyle(scene);

    const sceneWidth = rect.width;
    const circleWidth = parseFloat(circleStyle.width);
    // normalize db

    const targetX = 0.5292096219931272;
    const targetY = 0.15893470790378006;

    // normalize click
    const normalizedX = x / rect.width;
    const normalizedY = y / rect.width;

    const circleX = x - circleWidth / 2;
    const circleY = y - circleWidth / 2;

    const dropMenuX = x + circleWidth / 2;
    const dropMenuY = y + circleWidth / 5;

    setTargetCoordinate({ x: circleX, y: circleY });

    const border = parseFloat(circleStyle.borderWidth);
    const radius = (circleWidth - border * 2) / 2;
    const normalizeRadius = radius / sceneWidth;

    // subtract user x,y from db x,y, get he hypo and compare
    const a = normalizedX - targetX;
    const b = normalizedY - targetY;

    const distance = Math.hypot(a, b);
    const withInRange = distance <= normalizeRadius;

    console.log(withInRange);

    console.log(
      "normalize:",
      x,
      rect.width,
      " x=",
      normalizedX,
      "y=",
      normalizedY,
    );

    // TODO: if too close to the edge of the screen flip the x-cor of the dropdown
    setDropMenuCoordinate({ x: dropMenuX, y: dropMenuY });
    setVisibility(true);

    return;
  };

  const onConfirm = () => {
    // if the coors === recorded on server
  };

  // useEffect(() => {
  const boundingBox = () => {
    if (sceneRef.current) {
      setRect(sceneRef.current.getBoundingClientRect());
    }
  };

  //   boundingBox();
  // }, []);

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
