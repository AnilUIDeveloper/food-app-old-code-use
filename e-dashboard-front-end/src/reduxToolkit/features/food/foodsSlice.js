// src/reduxToolkit/features/food/foodsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk for fetching foods
export const fetchFoods = createAsyncThunk(
  "foods/fetchFoods",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("http://localhost:5000/foods");
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const foodsSlice = createSlice({
  name: "foods",
  initialState: {
    items: [],
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {
    // Add other synchronous reducers here if needed
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFoods.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchFoods.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchFoods.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export default foodsSlice.reducer;

// Selectors
export const selectAllFoods = (state) => state.foods.items;
export const selectFoodsStatus = (state) => state.foods.status;
export const selectFoodsError = (state) => state.foods.error;
