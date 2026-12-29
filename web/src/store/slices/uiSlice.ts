import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  mobileNavOpen: boolean;
  searchOpen: boolean;
  filterDrawerOpen: boolean;
  preloaderDone: boolean;
}

const initialState: UiState = {
  mobileNavOpen: false,
  searchOpen: false,
  filterDrawerOpen: false,
  preloaderDone: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setMobileNavOpen(state, action: PayloadAction<boolean>) {
      state.mobileNavOpen = action.payload;
    },
    setSearchOpen(state, action: PayloadAction<boolean>) {
      state.searchOpen = action.payload;
    },
    setFilterDrawerOpen(state, action: PayloadAction<boolean>) {
      state.filterDrawerOpen = action.payload;
    },
    setPreloaderDone(state, action: PayloadAction<boolean>) {
      state.preloaderDone = action.payload;
    },
    closeAllOverlays(state) {
      state.mobileNavOpen = false;
      state.searchOpen = false;
      state.filterDrawerOpen = false;
    },
  },
});

export const {
  setMobileNavOpen,
  setSearchOpen,
  setFilterDrawerOpen,
  setPreloaderDone,
  closeAllOverlays,
} = uiSlice.actions;

export default uiSlice.reducer;
