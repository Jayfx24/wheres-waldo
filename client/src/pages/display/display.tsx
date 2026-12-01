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

    console.log("Center X:", circleX);
    console.log("Center Y:", circleY);
    const dropMenuX = x + circleSize / 2;
    const dropMenuY = y + circleSize / 5;

    setTargetCoordinate({ x: circleX, y: circleY });

    const circleCoordinate = targetRef.current;
    if (circleCoordinate) {
      const border = parseFloat(getComputedStyle(circleCoordinate).borderWidth);
      console.log(border, circleCoordinate);
      const innerRange = (circleSize - border * 2) / 2;

      const distanceX = x - circleX;
      const distanceY = y - circleY;

      const isInside = distanceX ** 2 + distanceY ** 2 <= innerRange ** 2;
      const normalizedX = x / rect.width;
      const normalizedY = y / rect.height;
      console.log("normalize:", x, rect.width, " x=", normalizedX, "y=",normalizedY);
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
