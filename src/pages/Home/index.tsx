import { useState, useCallback, useRef, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAppKitAccount, useAppKit } from "@reown/appkit/react";
// import useVerify from "@hooks/home/useVerify";
import useCheckExtension from "@hooks/home/useCheckExtension";

import "./index.scss";

function Home() {
  return <div className="pageHome">Home</div>;
}

export default Home;
