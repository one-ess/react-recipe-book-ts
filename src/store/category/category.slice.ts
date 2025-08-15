import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Category, ICategoryState } from "./types";
import axios from "axios";

const initialState: ICategoryState = {
  categories: [],
  isLoadingCategories: false,
  error: null,
};

export const getCategories = createAsyncThunk<Category[], void, { rejectValue: string }>("category/fetchCategories", async (_, thunkAPI) => {
  try {
    const response = await axios.get<{ categories: Category[] }>("https://www.themealdb.com/api/json/v1/1/categories.php");
    return response.data.categories;
  } catch {
    return thunkAPI.rejectWithValue("Не удалось выполнить запрос");
  }
});

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getCategories.pending, (state) => {
      state.isLoadingCategories = true;
      state.error = null;
    });
    builder.addCase(getCategories.fulfilled, (state, action) => {
      state.categories = action.payload;
      state.isLoadingCategories = false;
      state.error = null;
    });
    builder.addCase(getCategories.rejected, (state, action) => {
      if (action.payload) {
        state.error = action.payload;
      }
      state.isLoadingCategories = false;
    });
  },
});

export default categorySlice.reducer;
