import { useEffect, useState } from "react";

type DeviceType = "mobile" | "tablet" | "desktop";

export default function useDeviceType(): DeviceType {
  const [deviceType, setDeviceType] = useState<DeviceType>(() => window.innerWidth <= 767 ? "mobile" : window.innerWidth <= 1024 ? "tablet" : "desktop");

  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth;

      if (width <= 767) {
        setDeviceType("mobile");
      } else if (width <= 1024) {
        setDeviceType("tablet");
      } else {
        setDeviceType("desktop");
      }
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  return deviceType;
}
