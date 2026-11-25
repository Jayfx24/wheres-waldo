import { createBrowserRouter } from "react-router";
import App from "./App";
import { Dashboard } from "./components/dashboard/dashboard";
import { Display } from "./components/display/display";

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
        path: "play",
        children: [{ path: ":id", Component: Display }],
      },
    ],
  },
]);
