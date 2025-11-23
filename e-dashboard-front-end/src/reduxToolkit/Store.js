import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counter/counterSlice";
import productReducer from "./features/product/productSlice";

import foodsReducer from "./features/food/foodsSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    product: productReducer,
    foods: foodsReducer,
  },
});
