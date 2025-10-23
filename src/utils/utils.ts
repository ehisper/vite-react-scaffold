import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
dayjs.extend(utc);

export function truncateStringMiddle(str, m = 5, n = 4, ellipsis = '...') {
  if (typeof str !== 'string') return '';
  if (m < 0 || n < 0) return str;
  if (str.length <= m + n) return str;

  const prefix = str.slice(0, m);
  const suffix = str.slice(-n);
  return `${prefix}${ellipsis}${suffix}`;
}

export const formatToUtcDate = (date: Date | number | string, format = 'YYYY.MM.DD'): string => {
  return dayjs(date).utc().format(format);
}

export const calculateDaysFromToday = (date: Date | number | string): number => {
  // const targetDay = dayjs(date).utc().startOf('day')
  // const today = dayjs().utc().startOf('day');
  // return targetDay.diff(today, 'day');
  const targetMs = dayjs(date).utc().valueOf();
  const nowMs = dayjs().utc().valueOf();

  const msDiff = nowMs - targetMs;

  const daysDiff = Math.trunc(msDiff / 86400000) + 1;

  return daysDiff;
};

export const copy = (textToCopy: string) => {
  if ("clipboard" in navigator) {
    navigator.clipboard.writeText(textToCopy);
  } else {
    function copyTextToClipboard(text: string) {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        const successful = document.execCommand("copy");
        const msg = successful ? "successful" : "unsuccessful";
        console.log("Copying text command was " + msg);
      } catch (err) {
        console.error("Unable to copy text: ", err);
      }
      document.body.removeChild(textArea);
    }
    // console.error("Clipboard API is not supported in this browser.");
    copyTextToClipboard(textToCopy);
  }
};

export const capitalizeFirstLetter = (str: string) => {
  if (typeof str !== 'string' || str.length === 0) {
    return str;
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Compare two version numbers (only supports numeric segments, e.g., x.y.z)
 * @param v1 Version number 1 (string in format like '1.0.2')
 * @param v2 Version number 2 (string in format like '1.1')
 * @returns 1 (v1 > v2), 0 (equal), -1 (v1 < v2)
 */
export function compareVersions(v1: string, v2: string): 1 | 0 | -1 {
  // Split version numbers into arrays of numbers (filter out empty strings to avoid empty version issues)
  const v1Parts = v1.split('.').map(part => parseInt(part, 10) || 0);
  const v2Parts = v2.split('.').map(part => parseInt(part, 10) || 0);

  // Get the length of the longest version number for comparison
  const maxLength = Math.max(v1Parts.length, v2Parts.length);

  for (let i = 0; i < maxLength; i++) {
    // Treat out-of-bounds segments as 0 (e.g., 1.0 is equivalent to 1.0.0)
    const num1 = v1Parts[i] ?? 0;
    const num2 = v2Parts[i] ?? 0;

    if (num1 > num2) return 1;
    if (num1 < num2) return -1;
  }

  // All segments are equal
  return 0;
}