import { useLoaderData, useLocation } from "react-router";
import styles from "./display.module.css";
import { useEffect, useRef, useState } from "react";
import { DropMenu } from "../../components/dropmenu/drop-menu";
import { useGame } from "../../context/GameProvider";
import { MapPin } from "lucide-react";
import type { CharacterPayload, ScenePayload } from "@waldo/shared";
import { service } from "../../service";
import { useToast } from "../../components/toast/ToastProvider";
import type { sceneLoader } from "../../loader";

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
  const { characters, selectedCharacters, setSelectedCharacters, setTimer,setCharacters } =
    useGame();
  const sceneData = useLoaderData<typeof sceneLoader>();

  const location = useLocation();
  const scene = location.state?.scene as ScenePayload;
  const sceneRef = useRef<HTMLImageElement | null>(null);
  const targetRef = useRef<HTMLSpanElement | null>(null);
  const selectedMap = new Map(selectedCharacters.map((c) => [c.id, c]));
  const { showToast } = useToast();



  console.log({ sceneData });

  useEffect(() => {
    const elapsedTime =
      Date.now() - new Date(sceneData.timer.startedAt).getTime();
    setTimer( elapsedTime);
  }, [sceneData, setTimer]);
 
   useEffect(() => {
   setCharacters(sceneData.character)
  }, [sceneData,setCharacters])

  const handleCoordinate = (e: React.PointerEvent<HTMLImageElement>) => {
    console.log(rect);

    if (!rect) throw new Error("bounding cors needed");

    const targetCircle = targetRef.current;

    if (!targetCircle || !scene) return;
    const x = e.clientX - rect.x;
    const y = e.clientY - rect.y;

    const circleStyle = getComputedStyle(targetCircle);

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
    console.log({ normalizedX, normalizedY });

    // TODO: if too close to the edge of the screen flip the x-cor of the dropdown
    setDropMenuCoordinate({ x: dropMenuX, y: dropMenuY });

    return;
  };

  const onConfirm = async (characterId: CharacterPayload["id"]) => {
    // normalize db
    if (!rect) return;
    console.log({ characterId });

    const { normalizedX, normalizedY, normalizedRadius } = normalizedCoordinate;

    // send to server

    const payload = {
      coordinates: {
        xCor: normalizedX,
        yCor: normalizedY,
        radius: normalizedRadius,
      },
      characterId,
      sceneId: scene.id,
    };
    setVisibility(false);
    const withInRange = await service.confirmSelection(payload);

    console.log(withInRange);

    if (withInRange?.isCorrect) {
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

      const character = characters.find((c) => c.id === characterId);
      return showToast(`${character?.name} spotted successfully`, "success");
    }

    return showToast(`wrong selection`, "error");
  };

  // useEffect(() => {
  const boundingBox = () => {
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
            // onClick={handleCoordinate}/]
            onPointerDown={handleCoordinate}
            onPointerDownCapture={boundingBox}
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
                  <MapPin size={16} fill="green" />
                </span>
              );
            }

            return <MapPin key={c.id} className="hide" />;
          })}
        </div>
      </div>
    </section>
  );
}
