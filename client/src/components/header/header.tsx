import clsx from "clsx";
import { useGame } from "../../context/GameProvider";
import styles from "./header.module.css";
import { Timer } from "../timer/timer";

export function Header() {
  const { isActive, characters, selectedCharacters, timer } = useGame();
  const selectedMap = new Map(selectedCharacters.map((c) => [c.id, c]));

  return (
    <header className="container flex a-center btw py-4 ">
      <div>Logo</div>
      {isActive && (
        <div className="flex a-center gap-4">
          <div className="flex a-center gap-3">
            {characters?.map((avatar) => {
              const selected = selectedMap.get(avatar.id);
              // console.log({ selected, selectedCharacters, selectedMap });

              return (
                <div key={avatar.id} className="flex a-center flex-y">
                  <div
                    className={clsx(
                      styles.avatarWrapper,
                      selected && styles.selected,
                    )}
                  >
                    <img
                      src={avatar.imgUrl}
                      alt={avatar.name}
                      className={clsx(selected && styles.selectedImg, "avatar")}
                    />
                  </div>
                  <span>{avatar.name}</span>
                </div>
              );
            })}
          </div>
          <Timer />{" "}
        </div>
      )}
    </header>
  );
}
