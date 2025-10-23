import { useCallback, useState } from "react";


const ALERTSHOWTIME = 7000;
const useAlertMsg = () => {
  const [alertMsg, setAlertMsg] = useState()
  // {
  //   loading: true, type: 'suc', title: 'title', desc: 'desc'
  // }
  // {
  //   type: "info",
  //     title: "Primus Extension update required",
  //       desc: "Please update to the latest version.",
  // }

  const setAlertMsgFn = useCallback(
    (msg: any, autoClose = true) => {
      setAlertMsg(msg);
      if (autoClose) {
        setTimeout(() => {
          setAlertMsg(undefined)
        }, ALERTSHOWTIME);
      }

    },
    []
  );
  const clearAlertMsgFn = useCallback(() => {
    setAlertMsg(undefined)
  }, []);
  return { alertMsg, setAlertMsgFn, clearAlertMsgFn };
};
export default useAlertMsg;
