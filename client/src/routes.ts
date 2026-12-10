import { createBrowserRouter, type LoaderFunctionArgs } from "react-router";
import App from "./App";
import { Dashboard } from "./pages/dashboard/dashboard";
import { Display } from "./pages/display/display";
import { service } from "./service";

export const router = createBrowserRouter([
  {
    Component: App,
    children: [
      {
        index: true,
        Component: Dashboard,
        // loader: async () => await fetch("data.json").then((res) => res.json()),
        loader: async () => await service.getScenes(),
      },
      {
        id: "play",
        path: "play",
        // loader: async () =>
        //   await fetch("characters.json").then((res) => res.json()),

        loader: async ({ params }: LoaderFunctionArgs) => {
          console.group({params})
          const { id } = params;
          return await service.getScene(Number(id));
        },

        children: [{ path: ":id", Component: Display }],
      },
    ],
  },
]);
