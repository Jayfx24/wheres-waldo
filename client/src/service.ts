import {
  type ApiResponse,
  // ApiResponse,
  type CharacterCoordinatesPayload,
  type CharacterPayload,
  type CreateLeaderboardPayload,
  type EndGamePayload,
  type LeaderboardPayload,
  type ScenePayload,
  type SceneWithCharacterAndTimerPayload,
  type TimerPayload,
} from "@waldo/shared";
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export type OnConfirmProps = {
  coordinates: CharacterCoordinatesPayload;
  characterId: CharacterPayload["id"];
  sceneId: ScenePayload["id"];
};

const confirmSelection = async (payload: OnConfirmProps) => {
  // scene and char id
  console.log({ payload });
  const { data } = await api.post(
    `/scenes/${payload.sceneId}/game/${payload.characterId}`,
    payload.coordinates,
  );
  return data?.data;
};

const getScenes = async (): Promise<ScenePayload[]> => {
  const { data } = await api.get("/scenes");
  return data.data;
};

const getScene = async (
  id: ScenePayload["id"],
): Promise<SceneWithCharacterAndTimerPayload> => {
  const { data } = await api.get(`/scenes/${id}`);
  return data.data;
};

const gameOver = async (
  id: ScenePayload["id"],
  timerId: TimerPayload["id"],
): Promise<EndGamePayload> => {
  const { data } = await api.post(`/scenes/${id}/end/${timerId}`);
  return data.data;
};

const getLeaderboard = async (sceneId: ScenePayload["id"]) => {
  const { data } = await api.get<ApiResponse<LeaderboardPayload[]>>(
    `/scenes/${sceneId}/leaderboard`,
  );
  return data.data;
};

const postLeaderboard = async (
  timerId: TimerPayload["id"],
  payload: CreateLeaderboardPayload,
) => {
  const { data } = await api.post<ApiResponse<LeaderboardPayload[]>>(
    `/leaderboard/${timerId}`,
    payload,
  );
  return data.data ?? [];
};

export const service = {
  confirmSelection,
  getScenes,
  getScene,
  getLeaderboard,
  postLeaderboard,
  gameOver,
};
