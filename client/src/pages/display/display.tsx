import { Link, useLoaderData, useNavigate, useRevalidator } from "react-router";
import styles from "./display.module.css";
import { useEffect, useRef, useState } from "react";
import { DropMenu } from "../../components/dropmenu/drop-menu";
import { useGame } from "../../context/GameProvider";

import type { CharacterPayload, LeaderboardPayload } from "@waldo/shared";
import { service } from "../../service";
import { useToast } from "../../components/toast/ToastProvider";
import type { sceneLoader } from "../../loader";
import { formatMsToMinutesAndSeconds } from "../../utils";
import clsx from "clsx";
import { Leaderboard } from "../../components/leaderboard";
import celebrateLogo from "../../assets/Celebration-rafiki.svg";
// BUG: Upon refresh it loses data in useLocation
export function Display() {
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [circleCoordinate, setCircleCoordinate] = useState({ x: 0, y: 0 });
  const [dropMenuCoordinate, setDropMenuCoordinate] = useState({ x: 0, y: 0 });
  const [leaderboard, setLeaderboard] = useState<LeaderboardPayload[]>([]);
  const [visibility, setVisibility] = useState(false);
  const [serverElapsed, setServerElapsed] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [normalizedCoordinate, setNormalizedCoordinates] = useState({
    normalizedX: 0,
    normalizedY: 0,
    normalizedRadius: 0,
  });
  const {
    characters,
    selectedCharacters,
    setSelectedCharacters,
    setTimer,
    setCharacters,
    setIsGameOver,
    handleRestart,
    setIsActive
  } = useGame();
  const { scene } = useLoaderData<typeof sceneLoader>();

  const parentRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<HTMLImageElement | null>(null);
  const circleRef = useRef<HTMLDivElement | null>(null);
  const selectedMarker = new Map(selectedCharacters.map((c) => [c.id, c]));
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { showToast } = useToast();
  const revalidator = useRevalidator();
  const navigate = useNavigate();
  // console.log({ scene });

  const openDialog = () => dialogRef && dialogRef.current?.showModal();
  const closeDialog = () => dialogRef && dialogRef.current?.close();

  useEffect(() => {
    
    const start = performance.now();
    // const elapsedTime = Date.now() - new Date(scene.timer.startedAt).getTime(); //TODO: serverNow

    setIsActive(true)
    setTimer(start);
  }, [setTimer,setIsActive]);

  useEffect(() => {
    setCharacters(scene.character);
  }, [scene, setCharacters]);

  const isComplete =
    characters.length > 1 && selectedCharacters.length === characters.length;

  useEffect(() => {
    const verifyGameOver = async () => {
      if (isComplete) {
        setIsGameOver(true);
        const isOver = await service.gameOver(scene.id, scene.timer.id);

        if (isOver.gameOver) {
          setServerElapsed(isOver.timer.elapsedMs);
          return openDialog();
        }
      }
    };

    verifyGameOver();
  }, [setIsGameOver, setServerElapsed, scene, isComplete]);

  // useEffect(()=>{
  //   const load = async ()=>{
  //     const leaderboard = await service.getLeaderboard(scene.id) ?? [];
  //     setSceneLeaderboard(lea)
  //   }
  // },[scene])
  const handleCoordinate = (e: React.PointerEvent<HTMLImageElement>) => {
    console.log(rect);

    const parentRect = parentRef.current?.getBoundingClientRect();
    if (!rect || !parentRect) throw new Error("bounding cors needed");
    console.log({ rect });
    const targetCircle = circleRef.current;

    if (!targetCircle || !scene) return;
    const sceneX = e.clientX - rect.x;
    const sceneY = e.clientY - rect.y;

    const offsetX = rect.x - parentRect.x;
    const offsetY = rect.y - parentRect.y;

    const circleStyle = getComputedStyle(targetCircle);
    console.log({ offsetX });

    const sceneWidth = rect.width;
    const circleWidth = parseFloat(circleStyle.width);
    const sceneOffsetX = sceneX + offsetX;
    const sceneOffsetY = sceneY + offsetY;
    // normalize click
    const normalizedX = sceneX / rect.width;
    const normalizedY = sceneY / rect.width;

    const circleX = sceneOffsetX - circleWidth / 2;
    const circleY = sceneOffsetY - circleWidth / 2;

    console.log({ sceneX, circleX, sceneY, circleY });
    console.log({ x: e.clientX, ey: e.clientY });

    const dropMenuX = sceneOffsetX + circleWidth / 2;
    const dropMenuY = sceneOffsetY + circleWidth / 5;

    // setMarkerCoordinate({ x: sceneOffsetX, y: sceneOffsetY });
    setCircleCoordinate({ x: circleX, y: circleY });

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
        timerId: scene.timer.id,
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
            xCor: circleCoordinate.x,
            yCor: circleCoordinate.y,
          },
        },
      ]);

      const character = characters.find((c) => c.id === characterId);
      showToast(`${character?.name} spotted successfully`, "success");

      return;
    }

    // If selected count matches scene characters count
    return showToast(`wrong selection`, "error");
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const username = formData.get("username") as string;

    console.log(username);
    if (!username) return;

    const leaderboard = await service.postLeaderboard(scene.timer.id, {
      username,
    });

    console.log({ leaderboard });

    if (leaderboard) {
      setIsCompleted(true);
      setLeaderboard(leaderboard);
      setIsLoading(true);
    }
  };

  const boundingBox = () => {
    if (sceneRef.current) {
      setRect(sceneRef.current.getBoundingClientRect());
      setVisibility(true);
    }
  };

  return (
    <section>
      <div className={styles.base} ref={parentRef}>
        <div className={styles.utils}>
          {visibility && (
            <>
              <div
                className={styles.circle}
                ref={circleRef}
                style={{
                  left: circleCoordinate.x,
                  top: circleCoordinate.y,
                }}
              ></div>

              <DropMenu
                positioning={dropMenuCoordinate}
                onConfirm={onConfirm}
              />
            </>
          )}
        </div>
        <div className={styles.sceneWrapper}>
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
        <div className={clsx("flex", styles.marker)} style={{}}>
          {characters.map((c) => {
            const selected = selectedMarker.get(c.id);

            if (selected) {
              return (
                <div
                  key={c.id}
                  // id={c.id}
                  className={clsx(styles.circle, styles.success)}
                  style={{
                    position: "absolute",
                    left: selected.coordinate.xCor,
                    top: selected.coordinate.yCor,
                  }}
                >
                  {/* <MapPin size={16} fill="green" /> */}
                </div>
              );
            }

            return <div key={c.id} className=""></div>;
          })}
        </div>
        <dialog ref={dialogRef} className={styles.dialog}>
          {/* get finial score from server */}
          {!isCompleted ? (
            <>
              <img src={celebrateLogo} alt="" />
              <h2 className={styles.sub}>
                Your time score is{" "}
                {formatMsToMinutesAndSeconds(serverElapsed)}{" "}
              </h2>

              <form onSubmit={handleSubmit} className="flex flex-y gap-4">
                <div className="flex flex-y gap-4">
                  <label htmlFor="username">Your desired name</label>
                  <input
                    type="text"
                    name="username"
                    placeholder="Save your time-score with your name"
                  />
                </div>
                <button type="submit" className={styles.dialogBtn}>
                  {isLoading ? "Loading..." : "Save"}
                </button>
              </form>
            </>
          ) : (
            <>
              <Leaderboard data={leaderboard} />
              <div className="flex btw gap-3 a-center">
                <button onClick={() =>  {navigate("/"); handleRestart(); closeDialog()}}>Home</button>
                <button onClick={() => window.location.reload()}>
                  Restart
                </button>
              </div>
            </>
          )}
        </dialog>
      </div>
    </section>
  );
}
