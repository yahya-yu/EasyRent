// The Redux store holds the app's shared data in three slices.
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice.js';
import itemsReducer from './itemsSlice.js';
import rentalRequestsReducer from './rentalRequestsSlice.js';

const reducers = {
  auth: authReducer,
  items: itemsReducer,
  rentalRequests: rentalRequestsReducer,
};

// Used by tests to create a fresh store (optionally with starting data).
export function createStore(preloadedState) {
  return configureStore({ reducer: reducers, preloadedState });
}

export const store = createStore();
