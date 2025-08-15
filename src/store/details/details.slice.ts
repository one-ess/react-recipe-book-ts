import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { IDetails, IDetailsState } from "./types";
import axios from "axios";

const initialState: IDetailsState = {
  details: [],
  isLoadingDetails: false,
  error: null,
};

export const getDetails = createAsyncThunk<IDetails[], string, { rejectValue: string }>("details/fetchDetails", async (mealId, thunkAPI) => {
  try {
    const response = await axios.get<{ meals: IDetails[] | "Invalid ID" | null }>(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);

    if (!response.data.meals || response.data.meals === "Invalid ID") {
      return thunkAPI.rejectWithValue("Не удалось найти детальную страницу рецепта");
    } else {
      return response.data.meals;
    }
  } catch {
    return thunkAPI.rejectWithValue("Не удалось выполнить запрос");
  }
});

const detailsSlice = createSlice({
  name: "details",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getDetails.pending, (state) => {
      state.isLoadingDetails = true;
      state.error = null;
    });
    builder.addCase(getDetails.fulfilled, (state, action) => {
      state.details = action.payload;
      state.isLoadingDetails = false;
      state.error = null;
    });
    builder.addCase(getDetails.rejected, (state, action) => {
      if (action.payload) {
        state.error = action.payload;
      }
      state.isLoadingDetails = false;
    });
  },
});

export default detailsSlice.reducer;
