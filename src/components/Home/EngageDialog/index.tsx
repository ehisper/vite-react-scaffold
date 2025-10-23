import React, { memo, useState, useEffect, useMemo } from "react";
import { useAppKitAccount } from "@reown/appkit/react";
import { compareVersions } from "@utils/utils";
import { EXTENSIONVERSION } from "@config/index";
import { useVerifyContext } from "@/context/verifyContext";
import PMask from "@components/PMask";
import PClose from "@components/PClose";
import PButton from "@components/PButton";
import "./index.scss";
import iconDataSourceX from "@images/common/iconDataSourceX.png";

const SCREENNAME = "primus_labs";
const TWEETID = "1978717588185342081";
const taskMetaObj = {
  follow: {
    taskName: "follow",
    eventName: "xEvent-follow",
    paramKey: "screen_name",
    paramValue: SCREENNAME,
    responseEventName: "xEvent-follow-res",
    taskDesc: "Follow @primus_labs",
    errorDesc: "Follow not detected",
  },
  repost: {
    taskName: "repost",
    eventName: "xEvent-repost",
    paramKey: "tweet_id",
    paramValue: TWEETID,
    responseEventName: "xEvent-repost-res",
    taskDesc: "Repost Primus Labs",
    errorDesc: "Retweet not detected",
  },
};

interface PProps {
  onClose: () => void;
  onSubmit: () => void;
}
const EngageDialog: React.FC<PProps> = memo(({ onClose, onSubmit }) => {
  const { setAlertMsgFn } = useVerifyContext();
  const { address } = useAppKitAccount();
  const [taskStatusObj, setTaskStatusObj] = useState({ follow: 0, repost: 0 });
  const submitable = useMemo(() => {
    return Object.values(taskStatusObj).every((i) => i === 1);
  }, [taskStatusObj]);
  const onClickTask = (taskName: string) => {
    if (window.primus) {
      const { eventName, paramKey, paramValue } = taskMetaObj[taskName];
      window.postMessage({
        target: "primusExtension",
        origin: "reputationRecord",
        name: eventName,
        params: {
          [paramKey]: [paramValue],
        },
      });
    } else {
      alert("Please install Primus Extension first");
    }
  };
  const reportXTaskRecordsFn = (taskName: string) => {
    let lastRecordsStr = localStorage.getItem("xTaskRecords");
    let initRecords = JSON.parse(lastRecordsStr || "{}");
    initRecords[address as string][taskName] = 1;
    localStorage.setItem("xTaskRecords", JSON.stringify(initRecords));
  };

  useEffect(() => {
    if (address) {
      let initRecords = {};
      let lastRecordsStr = localStorage.getItem("xTaskRecords");
      if (lastRecordsStr) {
        initRecords = JSON.parse(lastRecordsStr);
      }
      if (!initRecords[address]) {
        initRecords[address] = { follow: 0, repost: 0 };
      } else {
        const hadJoined = Object.values(initRecords[address]).some((i) => i);
        if (hadJoined) {
          setTaskStatusObj(initRecords[address]);
        }
      }
      localStorage.setItem("xTaskRecords", JSON.stringify(initRecords));
    }
  }, [address]);
  useEffect(() => {
    const msgFn = (e: any) => {
      const { origin, name, params } = e.data;
      if (origin === "primusExtension") {
        // const taskMetaObjValues = Object.values(taskMetaObj);
        const taskMetaObjValues = Object.keys(taskMetaObj).map(
          (i) => taskMetaObj[i]
        );
        const myResonseEventNames = taskMetaObjValues.map(
          (i) => i.responseEventName
        );
        if (myResonseEventNames.includes(name)) {
          const activeTaskMetaObj = taskMetaObjValues.find(
            (i) => i.responseEventName === name
          );
          const { paramKey, paramValue, taskName, errorDesc } =
            activeTaskMetaObj;
          const compareRes = compareVersions(
            window.primus?.version,
            EXTENSIONVERSION
          );
          const newVesionCondition =
            compareRes >= 0 && params[paramKey] === paramValue && params.result;
          const oldVersionCondition =
            compareRes < 0 && params[paramKey] === paramValue;
          if (newVesionCondition || oldVersionCondition) {
            setTaskStatusObj((i) => ({ ...i, [taskName]: 1 }));
            reportXTaskRecordsFn(taskName);
          } else {
            let msgObj = {
              type: "error",
              title: errorDesc,
            };
            setAlertMsgFn(msgObj);
          }
        }
      }
    };
    window.addEventListener("message", msgFn);
    return () => {
      window.removeEventListener("message", msgFn);
    };
  }, []);
  return (
    <PMask>
      <div className={`pDialog engageDialog`}>
        <PClose onClick={onClose} />
        <main>
          <h2>Engage with Primus</h2>
          <ul className="itemList">
            {Object.values(taskMetaObj).map((taskMetaInfo) => (
              <li
                className={`item ${
                  taskStatusObj[taskMetaInfo.taskName] === 1 ? "done" : ""
                }`}
                key={taskMetaInfo.taskName}
                onClick={() => onClickTask(taskMetaInfo.taskName)}
              >
                <div className="itemInfo">
                  <img src={iconDataSourceX} alt="" />
                  <div className="desc">{taskMetaInfo.taskDesc}</div>
                </div>
                {taskStatusObj[taskMetaInfo.taskName] === 1 && (
                  <div className="itemStatus">
                    <i className="iconfont icon-Legal"></i>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </main>
        <footer>
          <PButton
            text="Continue"
            onClick={onSubmit}
            disabled={!submitable}
            className="submitBtn"
          />
        </footer>
      </div>
    </PMask>
  );
});

export default EngageDialog;
