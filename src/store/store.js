import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './slices/counterSlice';
import postsReducer from './slices/postsSlice';
import productReducer from './slices/features/products/productsSlice'

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    posts: postsReducer ,
    products : productReducer,
  },
  devTools: true // Active Redux DevTools
});
