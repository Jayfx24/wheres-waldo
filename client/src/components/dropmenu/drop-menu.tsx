import { useGame } from "../../context/GameProvider";
import styles from "./drop-menu.module.css";

type DropMenuProps = {
  positioning: { x: number; y: number };
};
export function DropMenu({ positioning }: DropMenuProps) {
  const { characters } = useGame();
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
        {characters.map((x) => (
          <li value="" key={x.id}>
            <button>{x.name}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
