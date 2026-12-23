import type { LeaderboardPayload } from "@waldo/shared";
import { formatMsToMinutesAndSeconds } from "../utils";
import clsx from "clsx";
import styles from "./leaderboard.module.css"

export function Leaderboard({data}: {data: LeaderboardPayload[]}) {
  const sort = data.sort((a, b) => b.elapsedMs - a.elapsedMs);
  return (
    <div className={clsx("flex flex-y a-center gap-4 ",styles.base)}>
      <h2 className={styles.title}> Leaderboard</h2>

      <table className={styles.table}>
        <caption>Top 5 scores for this scene</caption>
        <thead>
          <tr>
            <th scope="col">Rank</th>
            <th scope="col">Player</th>
            <th scope="col">time</th>
            <th scope="col">date</th>
          </tr>
        </thead>
        <tbody>
          {sort.map((l, index) => (
            <tr key={l.id}>
              <td>{index + 1}</td>
              <td>{l.username}</td>
              <td>{formatMsToMinutesAndSeconds(l.elapsedMs) + " mins"}</td>
              <td>{new Date(l.completedAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
