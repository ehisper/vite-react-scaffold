import { Provider } from "react-redux";
import { createAppKit } from "@reown/appkit/react";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { store } from "./store";
import Router from "./router";
import { projectId, metadata, networks, wagmiAdapter } from "./config/appkit";

import "./App.css";

const queryClient = new QueryClient();

const generalConfig = {
  projectId,
  networks,
  metadata,
  themeMode: "light" as const,
  themeVariables: {
    "--w3m-accent": "#000000",
  },
  allowUnsupportedChain: false,
};

// Create modal
createAppKit({
  adapters: [wagmiAdapter],
  ...generalConfig,
  features: {
    email: false,
    socials: false,
    swaps: false,
    onramp: false,
    send: false,
    history: false,
    receive: false,

    // connectMethodsOrder: ["wallet"],
    // analytics: true, // Optional - defaults to your Cloud configuration
  },
});

export function App() {
  return (
    <div className={"pages"}>
      <WagmiProvider config={wagmiAdapter.wagmiConfig}>
        <QueryClientProvider client={queryClient}>
          <Provider store={store}>
            <Router />
          </Provider>
        </QueryClientProvider>
      </WagmiProvider>
    </div>
  );
}

export default App;
