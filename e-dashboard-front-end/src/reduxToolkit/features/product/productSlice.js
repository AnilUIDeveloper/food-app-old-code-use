// reduxToolkit/features/product/productSlice.js

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const addProduct = createAsyncThunk('product/addProduct', async (product, { rejectWithValue }) => {
  try {
    const response = await fetch("http://localhost:5000/add-product", {
      method: "POST",
      body: JSON.stringify(product),
      headers: {
        "Content-Type": "application/json",
        authorization: `bearer ${JSON.parse(localStorage.getItem('token'))}`
      }
    });
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

const initialState = {
  name: '',
  price: '',
  category: '',
  company: '',
  error: false,
  successMessage: ''
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setName: (state, action) => {
      state.name = action.payload;
    },
    setPrice: (state, action) => {
      state.price = action.payload;
    },
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setCompany: (state, action) => {
      state.company = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setSuccessMessage: (state, action) => {
      state.successMessage = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(addProduct.pending, (state) => {
        state.error = false;
        state.successMessage = '';
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.successMessage = 'Product added successfully!';
        // Optionally reset form fields
        state.name = '';
        state.price = '';
        state.category = '';
        state.company = '';
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.error = true;
        state.successMessage = '';
      });
  }
});

export const { setName, setPrice, setCategory, setCompany, setError, setSuccessMessage } = productSlice.actions;

export default productSlice.reducer;
