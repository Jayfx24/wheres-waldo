import { useLocation } from "react-router";
import type { sceneProps } from "../../types";
import styles from "./display.module.css";

export function Display() {
  const location = useLocation();
  const scene = location.state?.scene as sceneProps | undefined;
  return (
    <section className="display ">
      <div className="px-4 py-4">
        <img src={scene?.url} alt={scene?.title} className={styles.scene} />
      </div>
    </section>
  );
}
