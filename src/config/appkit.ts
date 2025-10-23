import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
// import { baseSepolia } from "@reown/appkit/networks";
import { base } from "@reown/appkit/networks";
import type { AppKitNetwork } from "@reown/appkit/networks";
import { walletConnectBaseUrl } from "./env";

// Get projectId from https://dashboard.reown.com
export const projectId = "86ece80801f49e9c6d367639a5b666d4";

if (!projectId) {
  throw new Error("Project ID is not defined");
}

export const metadata = {
  name: "Primus",
  description: "Primus lets you verify and compute any data in web3.",
  url: walletConnectBaseUrl, // origin must match your domain & subdomain
  icons: ["https://primuslabs.xyz/favicon.ico"],
};

// for custom networks visit -> https://docs.reown.com/appkit/react/core/custom-networks
// export const networks = [baseSepolia] as [AppKitNetwork, ...AppKitNetwork[]];
export const networks = [base] as [AppKitNetwork, ...AppKitNetwork[]];

//Set up the Wagmi Adapter (Config)
export const wagmiAdapter = new WagmiAdapter({
  projectId,
  networks,
});

export const config = wagmiAdapter.wagmiConfig;
