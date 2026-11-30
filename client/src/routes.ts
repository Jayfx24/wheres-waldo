import { createBrowserRouter } from "react-router";
import App from "./App";
import { Dashboard } from "./pages/dashboard/dashboard";
import { Display } from "./pages/display/display";

export const router = createBrowserRouter([
  {
    Component: App,
    children: [
      {
        index: true,
        Component: Dashboard,
        loader: async () => await fetch("data.json").then((res) => res.json()),
      },
      {
        id: "play",
        path: "play",
        loader: async () =>
          await fetch("characters.json").then((res) => res.json()),

        children: [{ path: ":id", Component: Display }],
      },
    ],
  },
]);
