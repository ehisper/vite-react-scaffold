import { configureStore } from "@reduxjs/toolkit";
import wallet from "./wallet";

export const store = configureStore({
  reducer: {
    wallet,
  },
  devTools: {
    serialize: {
      options: true,
    },
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;