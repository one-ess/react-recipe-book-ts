import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";

import categoriesReducer from "./category/category.slice";
import mealsReducer from "./meals/meals.slice";
import detailsReducer from "./details/details.slice";

export const store = configureStore({
  reducer: {
    categories: categoriesReducer,
    meals: mealsReducer,
    details: detailsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
