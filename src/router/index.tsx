import { createBrowserRouter, RouterProvider } from "react-router-dom";
import routerList from "./config";

let router = createBrowserRouter(routerList);

if (import.meta.hot) {
  import.meta.hot.dispose(() => router.dispose());
}

export function Fallback() {
  return <p>Loading</p>;
}
export default function Router() {
  // fallbackElement={<Fallback/>}
  return <RouterProvider router={router} />;
}
