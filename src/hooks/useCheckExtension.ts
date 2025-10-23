import { useEffect, useState, useCallback } from 'react'
import { EXTENSIONDOWNLOADLINK, EXTENSIONVERSION } from '@config/index'
import { compareVersions } from '@utils/utils'

const useCheckExtension = () => {
  //  0 uninstalled  1 right version 2 wrong version
  const [extensionInstalledF, setExtensionInstalledF] = useState(0);
  const installFn = () => {
    localStorage.setItem("lastActiveStep", '1');
    window.open(EXTENSIONDOWNLOADLINK);
  }
  const checkExtensionFn = useCallback((installFlag = true) => {
    if ([0, 2].includes(extensionInstalledF)) {
      if (installFlag) {
        let timeout = 0
        if (extensionInstalledF === 2) {
          timeout = 1500
        }
        setTimeout(() => {
          installFn()
        }, timeout)
      }
    }
    return extensionInstalledF
  }, [extensionInstalledF, installFn])
  useEffect(() => {
    setTimeout(() => {
      let f1 = !window.primus
      let f2 = false
      if (window.primus) {
        f2 = compareVersions(window.primus.version, EXTENSIONVERSION) < 0
      }
      if (f1) {
        setExtensionInstalledF(0);
      } else if (f2) {
        setExtensionInstalledF(2);
      } else {
        setExtensionInstalledF(1);
      }
    }, 0);
  }, []);

  useEffect(() => {
    const fn = function () {
      const lastActiveStep = localStorage.getItem("lastActiveStep");
      if (lastActiveStep) {
        if (document.hidden) {
          console.log("User opened another tab");
        } else {
          console.log("====lastActiveStep reload");
          window.location.reload();
        }
      }
    };
    document.addEventListener("visibilitychange", fn);
    return () => {
      document.removeEventListener("visibilitychange", fn);
    };
  }, []);
  useEffect(() => {
    const lastActiveStep = localStorage.getItem("lastActiveStep");
    if (lastActiveStep) {
      if (window.primus && compareVersions(window.primus.version, EXTENSIONVERSION) >= 0) {
        localStorage.removeItem("lastActiveStep");
      }
    }
  }, []);

  return { checkExtensionFn }
};
export default useCheckExtension;
