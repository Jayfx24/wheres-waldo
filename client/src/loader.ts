import type { LoaderFunctionArgs } from "react-router";
import { service } from "./service";

export const sceneLoader = async ({ params }: LoaderFunctionArgs) => {
  console.group({ params });
  const { id } = params;
  return await service.getScene(Number(id));
};
