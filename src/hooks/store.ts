// src/hooks/store.ts

import { create } from 'zustand';
import { Tier, AppAction } from '@/constants/types';

interface AppStore {
  currentTier: Tier;
  dispatch: (action: AppAction) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  currentTier: 'BASIC',

  dispatch: (action) => {
    if (action.type === 'UPGRADE_TIER') {
      set({ currentTier: action.newTier });
    }
    if (action.type === 'RESET_USER') {
      set({ currentTier: 'BASIC' });
    }
  },
}));