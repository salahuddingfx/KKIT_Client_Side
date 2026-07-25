import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  mobileMenuOpen: boolean;
  commandPaletteOpen: boolean;
  cartDrawerOpen: boolean;
  activeModal: string | null; // e.g., 'login', 'register', 'pricing-contact'
}

const initialState: UiState = {
  mobileMenuOpen: false,
  commandPaletteOpen: false,
  cartDrawerOpen: false,
  activeModal: null,
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    setMobileMenuOpen: (state, action: PayloadAction<boolean>) => {
      state.mobileMenuOpen = action.payload;
    },
    toggleCommandPalette: (state) => {
      state.commandPaletteOpen = !state.commandPaletteOpen;
    },
    setCommandPaletteOpen: (state, action: PayloadAction<boolean>) => {
      state.commandPaletteOpen = action.payload;
    },
    toggleCartDrawer: (state) => {
      state.cartDrawerOpen = !state.cartDrawerOpen;
    },
    setCartDrawerOpen: (state, action: PayloadAction<boolean>) => {
      state.cartDrawerOpen = action.payload;
    },
    openModal: (state, action: PayloadAction<string>) => {
      state.activeModal = action.payload;
    },
    closeModal: (state) => {
      state.activeModal = null;
    },
  },
});

export const {
  toggleMobileMenu,
  setMobileMenuOpen,
  toggleCommandPalette,
  setCommandPaletteOpen,
  toggleCartDrawer,
  setCartDrawerOpen,
  openModal,
  closeModal,
} = uiSlice.actions;

export default uiSlice.reducer;
