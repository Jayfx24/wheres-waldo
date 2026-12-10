import { useLocation } from "react-router";
import { type CharacterProps, type sceneProps } from "../../types";
import styles from "./display.module.css";
import { useRef, useState } from "react";
import { DropMenu } from "../../components/dropmenu/drop-menu";
import { useGame } from "../../context/GameProvider";
import { MapPin } from "lucide-react";
import type { CharacterPayload, ScenePayload } from "@waldo/shared";



// BUG: Upon refresh it loses data in useLocation
export function Display() {
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [targetCoordinate, setTargetCoordinate] = useState({ x: 0, y: 0 });
  const [dropMenuCoordinate, setDropMenuCoordinate] = useState({ x: 0, y: 0 });
  const [clickCoordinate, setClickCoordinate] = useState({ x: 0, y: 0 });
  const [visibility, setVisibility] = useState(false);
  const [normalizedCoordinate, setNormalizedCoordinates] = useState({
    normalizedX: 0,
    normalizedY: 0,
    normalizedRadius: 0,
  });
  const { characters, selectedCharacters, setSelectedCharacters } = useGame();

  const location = useLocation();
  const scene = location.state?.scene as ScenePayload | undefined;
  const sceneRef = useRef<HTMLImageElement | null>(null);
  const targetRef = useRef<HTMLSpanElement | null>(null);
  const selectedMap = new Map(selectedCharacters.map((c) => [c.id, c]));

  // coordinate relative to the image
  // TODO: Mobile touch event instead of mouse
  const handleCoordinate = (e: React.MouseEvent<HTMLImageElement>) => {
    console.log(rect);

    if (!rect) throw new Error("bounding cors needed");

    const targetCircle = targetRef.current;
    const scene = sceneRef.current;

    console.log(targetCircle, scene);
    if (!targetCircle || !scene) return;
    const x = e.clientX - rect.x;
    const y = e.clientY - rect.y;

    const circleStyle = getComputedStyle(targetCircle);
    const sceneStyle = getComputedStyle(scene);

    const sceneWidth = rect.width;
    const circleWidth = parseFloat(circleStyle.width);
    // normalize db

    // const targetX = 0.5292096219931272;
    // const targetY = 0.15893470790378006;

    // normalize click
    const normalizedX = x / rect.width;
    const normalizedY = y / rect.width;

    const circleX = x - circleWidth / 2;
    const circleY = y - circleWidth / 2;

    const dropMenuX = x + circleWidth / 2;
    const dropMenuY = y + circleWidth / 5;

    setClickCoordinate({ x, y });
    setTargetCoordinate({ x: circleX, y: circleY });

    const border = parseFloat(circleStyle.borderWidth);
    const radius = (circleWidth - border * 2) / 2;
    const normalizedRadius = radius / sceneWidth;
    //
    setNormalizedCoordinates({ normalizedX, normalizedY, normalizedRadius });
    console.log({ normalizedX, normalizedY })
    // subtract user x,y from db x,y, get he hypo and compare
    // move below to server
    // const a = normalizedX - targetX;
    // const b = normalizedY - targetY;

    // const distance = Math.hypot(a, b);
    // const withInRange = distance <= normalizedRadius;

    // console.log(withInRange);

    // console.log(
    //   "normalize:",
    //   x,
    //   rect.width,
    //   " x=",
    //   normalizedX,
    //   "y=",
    //   normalizedY,
    // );

    // TODO: if too close to the edge of the screen flip the x-cor of the dropdown
    setDropMenuCoordinate({ x: dropMenuX, y: dropMenuY });

    return;
  };

  const onConfirm = async (characterId: CharacterPayload["id"]) => {
    // normalize db
    if (!rect) return;

    const targetX = 0.5292096219931272;
    const targetY = 0.15893470790378006;

    const { normalizedX, normalizedY, normalizedRadius } = normalizedCoordinate;
    const a = normalizedX - targetX;
    const b = normalizedY - targetY;

    const distance = Math.hypot(a, b);
    const withInRange = distance <= normalizedRadius;

    console.log(withInRange);
    setVisibility(false);

    if (withInRange) {
      setSelectedCharacters((prev) => [
        ...prev,
        {
          id: characterId,
          coordinate: {
            xCor: clickCoordinate.x,
            yCor: clickCoordinate.y,
          },
        },
      ]);
    }
    // const response = await service.confirmSelection({
    //   ...normalizedCoordinate,
    //   characterId,
    // });

    //
    return console.log({ ...normalizedCoordinate, characterId });
  };

  // useEffect(() => {
  const boundingBox = () => {
    console.log("clicked");
    if (sceneRef.current) {
      setRect(sceneRef.current.getBoundingClientRect());
      setVisibility(true);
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
            {
              <DropMenu
                positioning={dropMenuCoordinate}
                onConfirm={onConfirm}
              />
            }
          </div>
        )}

        <div className="">
          <img
            src={scene?.imgUrl}
            alt={scene?.title}
            className={styles.scene}
            onClick={handleCoordinate}
            onClickCapture={boundingBox}
            ref={sceneRef}
          />
        </div>
        <div className="pins" style={{}}>
          {characters.map((c) => {
            const selected = selectedMap.get(c.id);

            if (selected) {
              return (
                <span
                  key={c.id}
                  // id={c.id}
                  style={{
                    position: "absolute",
                    left: selected.coordinate.xCor,
                    top: selected.coordinate.yCor,
                  }}
                >
                  <MapPin size={16} fill="red" />
                </span>
              );
            }

            return <MapPin key={c.id}  className="hide" />;
          })}
        </div>
      </div>
    </section>
  );
}
