import axios from "axios";

export type OnConfirmProps = {
  normalizedX: number;
  normalizedY: number;
  normalizedRadius: number;
  characterId: string
};

const confirmSelection = async (payload: OnConfirmProps) => {
  const { data } = await axios.post("/", payload);
  return data;
};
export const service = { confirmSelection };
