import React, { memo } from "react";
import PLoading2 from "@components/PLoading2";
import "./index.scss";
type Msg = {
  type: string;
  title: string;
  desc?: string;
  loading?: boolean;
};
const PAlert: React.FC<Msg> = memo(
  ({ type = "suc", title = "", desc = "", loading = false }) => {
    return (
      <div className={`pAlert ${type}`}>
        {loading ? (
          <div className="loadingWrapper">
            <PLoading2 />
          </div>
        ) : (
          <>
            {type === "suc" && <i className={`iconfont icon-success`}></i>}
            {type === "error" && (
              <i className={`iconfont icon-iconfontAlertError`}></i>
            )}
            {type === "info" && <i className={`iconfont icon-iconInfo`}></i>}
          </>
        )}
        <div className="txtWrapper">
          {title && (
            <h1 className={`pAlertTit ${!desc && "middleTit"}`}>{title}</h1>
          )}
          {desc && <h2 className="pAlertDesc">{desc}</h2>}
        </div>
      </div>
    );
  }
);

export default PAlert;
