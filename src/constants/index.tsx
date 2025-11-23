import { HiOutlineHome, HiOutlineUsers, HiOutlineChartBar, HiOutlineCog } from "react-icons/hi";

export const sideBarItems = [
  {
    id: 1,
    path: "/",
    label: "Dashboard",
    icon: <HiOutlineHome />,
  },
  {
    id: 2,
    path: "/users",
    label: "Users",
    icon: <HiOutlineUsers />,
  },
  {
    id: 3,
    path: "/stats",
    label: "Statistics",
    icon: <HiOutlineChartBar />,
  },
  {
    id: 4,
    path: "/settings",
    label: "Settings",
    icon: <HiOutlineCog />,
  },
];