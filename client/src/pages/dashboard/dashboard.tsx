import { Link, useLoaderData } from "react-router";
import type { sceneProps } from "../../types";
import styles from "./dashboard.module.css";
import clsx from "clsx";
import type { ScenePayload } from "@waldo/shared";

export function Dashboard() {
  // RECEIVES PROPS FROM LOADER
  const scenes: ScenePayload[] = useLoaderData();

  return (
    <section className={styles.base}>
      <div className="container">
        <ul className={styles.scenes}>
          {scenes.map((scene) => (
            <li
              key={scene.title}
              className={clsx(styles.scene, "flex flex-y gap-2")}
            >
              <img src={scene.imgUrl} alt={scene.title} className={styles.img} />
              <span className={styles.title}>
                <p>{scene.title}</p>
              </span>
              <Link
                to={`play/${scene.id}`}
                className={styles.link}
                state={{ scene }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
