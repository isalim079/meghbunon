import { configureStore, createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { baseApi } from "./api/baseApi";
import uiReducer from "./slices/uiSlice";
import wishlistReducer, {
  clearWishlist,
  removeFromWishlist,
  toggleWishlist,
} from "./slices/wishlistSlice";
import authReducer from "./slices/authSlice";
import { saveWishlistIds } from "@/lib/storage";

const wishlistPersistenceMiddleware = createListenerMiddleware();

wishlistPersistenceMiddleware.startListening({
  matcher: isAnyOf(toggleWishlist, removeFromWishlist, clearWishlist),
  effect: (_action, listenerApi) => {
    const state = listenerApi.getState() as RootState;
    saveWishlistIds(state.wishlist.ids);
  },
});

export function makeStore() {
  return configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
      ui: uiReducer,
      wishlist: wishlistReducer,
      auth: authReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware()
        .prepend(wishlistPersistenceMiddleware.middleware)
        .concat(baseApi.middleware),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
