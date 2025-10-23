import { memo } from "react";
// import Nav from "./Nav";
import ConnectBlock from "./ConnectBlock";
import logoWithText from "@images/layout/logoWithText.png";
import "./index.scss";

const Header: React.FC = memo(() => {
  const onClickLogo = () => {
    window.open("https://primuslabs.xyz/");
  };
  return (
    <header className="layoutHeader">
      <div className="con">
        <div className="logoWrapper">
          <img src={logoWithText} alt="" onClick={onClickLogo} />
        </div>
        {/* <Nav /> */}
        <div className="conntectBtnWrapper">
          <ConnectBlock />
        </div>
      </div>
    </header>
  );
});
export default Header;
