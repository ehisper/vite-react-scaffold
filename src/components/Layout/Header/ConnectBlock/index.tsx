import { memo, useMemo } from "react";
import {
  // useAppKitState,
  // useAppKitTheme,
  // useAppKitEvents,
  useAppKitAccount,
  useWalletInfo,
  useAppKitNetwork,
  useAppKit,
} from "@reown/appkit/react";
import { chainMetaInfos } from "@config/index";
import { truncateStringMiddle } from "@utils/utils";
import PButton from "@components/PButton";

import "./index.scss";

const ConnectBlock: React.FC = memo(() => {
  const { address, isConnected } = useAppKitAccount();
  const { open } = useAppKit();
  const { walletInfo } = useWalletInfo();
  // console.log("walletInfo", walletInfo);
  const networkObj = useAppKitNetwork();

  // const { caipNetwork, caipNetworkId, chainId, switchNetwork } = useAppKitNetwork()
  // const state = useAppKitState();
  // console.log("state", state);
  // console.log("networkObj", networkObj);
  // const chainInfo =
  // const onClickConnect = useCallback(() => {}, []);
  const chainMetaInfo = useMemo(() => {
    if (networkObj?.chainId && networkObj?.chainId in chainMetaInfos) {
      return chainMetaInfos[networkObj.chainId];
    }
  }, []);
  return (
    <>
      {isConnected ? (
        <div className="connectedWrapper">
          <div className="chainInfoWrapper">
            <img src={chainMetaInfo?.icon} alt="" />
            {/* {networkObj.chainId} */}
          </div>
          <div className="walletInfoWrapper">
            <div className="walletIconWrapper">
              <img src={walletInfo?.icon} alt="" />
            </div>
            <div
              className="addressWrapper"
              onClick={() => {
                open({ view: "Account" });
              }}
            >
              {truncateStringMiddle(address)}
            </div>
          </div>
        </div>
      ) : (
        <PButton text="Connect wallet" onClick={open} className="connectBtn" />
      )}
    </>
  );
});
export default ConnectBlock;
