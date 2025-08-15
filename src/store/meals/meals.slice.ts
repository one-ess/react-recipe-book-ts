import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IMealsState, Meal } from "./types";
import axios from "axios";

const initialState: IMealsState = {
  meals: [],
  isLoadingMeals: false,
  error: null,
};

export const getMeals = createAsyncThunk<Meal[], string, { rejectValue: string }>("meals/fetchMeals", async (category, thunkAPI) => {
  try {
    const response = await axios.get<{ meals: Meal[] | null }>(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
    if (!response.data.meals) {
      return thunkAPI.rejectWithValue("Не удалось найти блюда по заданной категории");
    } else {
      return response.data.meals;
    }
  } catch {
    return thunkAPI.rejectWithValue("Не удалось выполнить запрос");
  }
});

const mealsSlice = createSlice({
  name: "meals",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getMeals.pending, (state) => {
      state.isLoadingMeals = true;
      state.error = null;
    });
    builder.addCase(getMeals.fulfilled, (state, action) => {
      state.meals = action.payload;
      state.isLoadingMeals = false;
      state.error = null;
    });
    builder.addCase(getMeals.rejected, (state, action) => {
      if (action.payload) {
        state.error = action.payload;
      }
      state.isLoadingMeals = false;
    });
  },
});

export default mealsSlice.reducer;
