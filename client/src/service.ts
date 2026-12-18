import type {
  ApiResponse,
  CharacterCoordinatesPayload,
  CharacterPayload,
  ScenePayload,
  SceneWithCharacterPayload,
} from "@waldo/shared";
import axios from "axios";

export type OnConfirmProps = {
  coordinates: CharacterCoordinatesPayload;
  characterId: CharacterPayload["id"];
  sceneId: ScenePayload["id"];
};

const confirmSelection = async (payload: OnConfirmProps) => {
  // scene and char id
  console.log({ payload });
  const { data } = await axios.post(
    `/api/scenes/${payload.sceneId}/game/${payload.characterId}`,
    payload.coordinates,
  );
  return data?.data;
};

const getScenes = async (): Promise<ApiResponse<ScenePayload[]>> => {
  const { data } = await axios.get("/api/scenes");
  return data?.data;
};

const getScene = async (
  id: ScenePayload["id"],
): Promise<SceneWithCharacterPayload> => {
  const { data } = await axios.get(`/api/scenes/${id}`);
  return data.data;
};

const gameOver = async (
  id: ScenePayload["id"],
  timerId: 
): Promise<SceneWithCharacterPayload> => {
  const { data } = await axios.get(`/api/scenes/${id}`);
  return data.data;
};

// const start = async (payload) => {
//   const { data } = await axios.post(
//     `/api/scenes/${payload.sceneId}/start`,
//     payload.coordinates,
//   );
//   return data?.data;
// };

export const service = { confirmSelection, getScenes, getScene };
