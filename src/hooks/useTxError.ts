import { useCallback } from "react";
import { capitalizeFirstLetter } from '@utils/utils'
// import useAlertMsg from "./useAlertMsg";

const useTxError = () => {
  // const { setAlertMsgFn } = useAlertMsg();
  const txErrorMsgFn = useCallback((error: any) => {
    let msgObj = {
      type: "error",
      title: "Processing failed",
      desc: "Please try again.",
    };
    // TODO
    if (error?.code) {
      if (typeof parseInt(error?.code) === 'number') {
        if (['00013', '10003'].includes(error?.code)) {
          let myErrorTipObj = {
            '00013': {
              title: 'Target data missing',
              desc: 'Please ensure you are logged in and try again. Error 00013.'
            },
            '10003': {
              title: 'Unstable internet',
              desc: 'Please try again. Error 10003.'
            }
          }
          msgObj = {
            type: "error",
            title: myErrorTipObj[error?.code].title,
            desc: myErrorTipObj[error?.code].desc,
          };
        } else {
          msgObj = {
            type: "error",
            title: error?.message,
            desc: `Please try again. Error ${error?.code}`,
          };
        }

      }
    }

    if (typeof error === "string") {
      if (error.indexOf("insufficient balance") > -1 || error.indexOf("may insufficient funds") > -1) {
        msgObj = {
          type: "error",
          title: "Transaction failed",
          desc: "Insufficient wallet balance.",
        };
      } else {
        let errorStr =
          capitalizeFirstLetter(error)
        msgObj = {
          type: "error",
          title: errorStr,
          desc: "",
        };
      }
    }
    let errorStr = error?.message
    let errorStr2 = ''
    let wrongChainStr = "state histories haven't been fully indexed yet"
    let timeoutStr = "timeout"
    try {
      errorStr2 = JSON.parse(error)
    } catch { }
    if (errorStr?.includes(wrongChainStr) || errorStr2?.includes(wrongChainStr)) {
      msgObj = {
        type: "error",
        title: "Wallet inactive on Base Sepolia",
        desc: "Please switch to refresh.",
      };
    }
    if (errorStr?.toLowerCase().includes(timeoutStr.toLowerCase()) || errorStr2?.toLowerCase().includes(timeoutStr.toLowerCase())) {
      msgObj = {
        type: "error",
        title: "Task timeout",
        desc: "Network connection timed out. Please try again.",
      };
    }
    let requestLimitStr = "request is being rate limited."
    if (errorStr?.toLowerCase().includes(requestLimitStr) || errorStr2?.toLowerCase().includes(requestLimitStr)) {
      msgObj = {
        type: "error",
        title: "Transaction failed",
        desc: "Request is being rate limited.",
      };
    }

    return msgObj
    // setAlertMsgFn(msgObj);
  }, []);
  return { txErrorMsgFn };
};
export default useTxError;
