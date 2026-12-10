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
  const { data } = await axios.post(
    `/api/scenes/${payload.characterId}/${payload.sceneId}`,
    payload.coordinates,
  );
  return data;
};

const getScenes = async (): Promise<ApiResponse<ScenePayload[]>> => {
  const { data } = await axios.get("/api/scenes");
  return data;
};

const getScene = async (
  id: ScenePayload["id"],
): Promise<ApiResponse<SceneWithCharacterPayload>> => {
  const { data } = await axios.get(`/api/scenes/${id}`);
  return data;
};

export const service = { confirmSelection, getScenes, getScene };
