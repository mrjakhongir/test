import HomePage from "@/pages/home/ui/home-page";
import { createBrowserRouter } from "react-router-dom";

import { RoutePaths } from "@/shared/routes/route-paths";

export const router = createBrowserRouter([
  {
    path: RoutePaths.HOME,
    element: <HomePage />,
  },
]);
