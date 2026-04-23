import { create } from "zustand";

interface UiState {
  isFilterDrawerOpen: boolean;
  isLoginPromptOpen: boolean;
  openFilterDrawer: () => void;
  closeFilterDrawer: () => void;
  openLoginPrompt: () => void;
  closeLoginPrompt: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  isFilterDrawerOpen: false,
  isLoginPromptOpen: false,
  openFilterDrawer: () => set({ isFilterDrawerOpen: true }),
  closeFilterDrawer: () => set({ isFilterDrawerOpen: false }),
  openLoginPrompt: () => set({ isLoginPromptOpen: true }),
  closeLoginPrompt: () => set({ isLoginPromptOpen: false })
}));
