import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0,
    history: []
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
      state.history.push({ action: 'increment', value: state.value, timestamp: new Date().toISOString() });
    },
    decrement: (state) => {
      state.value -= 1;
      state.history.push({ action: 'decrement', value: state.value, timestamp: new Date().toISOString() });
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
      state.history.push({ action: `incrementBy${action.payload}`, value: state.value, timestamp: new Date().toISOString() });
    },
    reset: (state) => {
      state.value = 0;
      state.history = [];
    }
  }
});

export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;
export default counterSlice.reducer;
