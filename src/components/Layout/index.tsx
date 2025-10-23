import React, { memo } from "react";
import { Outlet } from "react-router-dom";

import Header from "./Header";
import "./index.scss";

const Layout: React.FC = memo(() => {
  return (
    <div className="layout">
      <Header />
      <div className="pageContentWrapper">
        <div className="pageContent">
          <Outlet />
        </div>
      </div>
    </div>
  );
});
export default Layout;
