import { memo } from "react";
import "./index.scss";

const PLoading = memo(() => {
  return (
    <div className="pLoading spinnerWrapper">
      <div className="loading-spinner"></div>
    </div>
  );
});

export default PLoading;
