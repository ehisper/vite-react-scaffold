export type ENVType = "development" | "production";
export const curEnv = import.meta.env.MODE;
export const walletConnectBaseUrlMap = {
  development: 'http://api-dev.padolabs.org/',
  production: 'https://app.primuslabs.xyz',
};
export const walletConnectBaseUrl = walletConnectBaseUrlMap[curEnv as ENVType];

export const serviceApiBaseUrlMap = {
  // development: 'https://api-dev.padolabs.org',
  development: 'https://api.padolabs.org',
  production: 'https://api.padolabs.org',
};
export const serviceApiBaseUrl = serviceApiBaseUrlMap[curEnv as ENVType];