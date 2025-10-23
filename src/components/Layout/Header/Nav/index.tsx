import { memo } from "react";
import { useNavigate } from "react-router-dom";
import "./index.scss";

const NAVSOBJ = {
  home: {
    title: "Home",
    path: "/home",
    otherPath: "/",
  },
  rewards: {
    title: "Rewards",
    path: "/rewards",
    otherPath: "",
  },
  ecosystem: {
    title: "Ecosystem",
    path: "/ecosystem",
    otherPath: "",
  },
};
const Header: React.FC = memo(() => {
  const navigate = useNavigate();
  const onClickNavItem = (item) => {
    navigate(item.path);
  };
  return (
    <ul className="navList">
      {Object.values(NAVSOBJ).map((item) => (
        <li
          className={`navItem ${
            location.pathname === item.path ||
            (location.pathname === item.otherPath)
              ? "active"
              : ""
          }`}
          key={item.title}
          onClick={() => {
            onClickNavItem(item);
          }}
        >
          {item.title}
        </li>
      ))}
    </ul>
  );
});
export default Header;
