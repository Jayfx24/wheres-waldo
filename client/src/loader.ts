import type { LoaderFunctionArgs } from "react-router";
import { service } from "./service";

export const sceneLoader = async ({ params }: LoaderFunctionArgs) => {
  console.group({ params });
  const { id } = params;

  const scene = await service.getScene(Number(id));
  const leaderboard = await service.getLeaderboard(Number(id)) ?? [];
  return { scene, leaderboard };
};
