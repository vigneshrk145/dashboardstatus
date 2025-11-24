import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FavoritesState {
  campaignIds: string[];
}

const initialState: FavoritesState = {
  campaignIds: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<string>) => {
      if (!state.campaignIds.includes(action.payload)) {
        state.campaignIds.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.campaignIds = state.campaignIds.filter(id => id !== action.payload);
    },
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const campaignId = action.payload;
      if (state.campaignIds.includes(campaignId)) {
        state.campaignIds = state.campaignIds.filter(id => id !== campaignId);
      } else {
        state.campaignIds.push(campaignId);
      }
    },
    clearFavorites: (state) => {
      state.campaignIds = [];
    },
  },
});

export const { addFavorite, removeFavorite, toggleFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;