import type { CharacterPayload } from "@waldo/shared";
import { useGame } from "../../context/GameProvider";
import styles from "./drop-menu.module.css";

type DropMenuProps = {
  positioning: { x: number; y: number };
  onConfirm: (characterId: CharacterPayload["id"]) => void;
};
export function DropMenu({ positioning, onConfirm }: DropMenuProps) {
  const { characters, selectedCharacters } = useGame();
  const selectedMap = new Map(selectedCharacters.map((c) => [c.id, c]));

  return (
    <div
      className={styles.base}
      style={{
        left: positioning.x,
        top: positioning.y,
      }}
    >
      <span>Select your char</span>
      <ul id="characters">
        {characters.map((x) => {
          
          return (
             (
              <li value="" key={x.id} >
                <button onClick={() => onConfirm(x.id)} disabled={selectedMap.has(x.id)}>{x.name}</button>
              </li>
            )
          );
        })}
      </ul>
    </div>
  );
}
