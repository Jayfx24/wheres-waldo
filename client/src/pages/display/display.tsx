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
  const circleSize = 50;

  // coordinate relative to the image
  const handleCoordinate = (e: React.MouseEvent<HTMLImageElement>) => {
    console.log(rect);

    if (!rect) throw new Error("bounding cors needed");

    const x = e.clientX - rect.x;
    const y = e.clientY - rect.y;

    const circleX = x - circleSize / 2;
    const circleY = y - circleSize / 2;

    // normalize db
    const targetX = 612 / rect.width;
    const targetY = 190 / rect.width;

    // normalize click
    const normalizedX = x / rect.width;
    const normalizedY = y / rect.width;

    console.log("normalized X:", normalizedX, x);
    console.log("normalized Y:", normalizedY, y);
    const dropMenuX = x + circleSize / 2;
    const dropMenuY = y + circleSize / 5;

    setTargetCoordinate({ x: circleX, y: circleY });

    const targetCircle = targetRef.current;
    const scene = sceneRef.current;
    if (targetCircle && scene) {
      const circleStyle = getComputedStyle(targetCircle);
      const sceneStyle = getComputedStyle(scene);

      const sceneWidth = rect.width;

      // normalize circle
      const normalizeCircle = parseFloat(circleStyle.width) / sceneWidth;

      // normalize border
      const border = parseFloat(circleStyle.borderWidth);

      // const radius = (circleSize - border * 2) / 2;
      const normalizeCircleBorder = border / sceneWidth;
      const normalizeRadius = (normalizeCircle - normalizeCircleBorder * 2) / 2;
      console.log(normalizeCircle, normalizeRadius);

      // subtract user x,y from db x,y, get he hypo and compare
      const a = normalizedX - targetX;
      const b = normalizedY - targetY;

      const distance = Math.hypot(a, b);
      const withInRange = distance <= normalizeRadius;
      console.log("distance", distance);
      console.log({
        normalizedX,
        normalizedY,
        targetX,
        targetY,
        a,
        b,
        distance,
        normalizeRadius,
        withinRange: distance <= normalizeRadius,
      });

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
    }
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
