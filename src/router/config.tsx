import Home from "@/pages/Home";
import Rewards from "@/pages/Rewards";
import EcoSystem from "@/pages/EcoSystem";
import Layout from "@components/Layout";
const routerList = [
  {
    path: "/",
    Component: Layout,
    children: [
      {
        Component: Home,
        index: true,
      },
      {
        path: "home",
        Component: Home,
      },
      {
        path: "rewards",
        Component: Rewards,
      },
      {
        path: "ecosystem",
        Component: EcoSystem,
      },
    ],
  },
];

export default routerList;
