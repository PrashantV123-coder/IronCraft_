import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const VITE_BASE_URL=`${(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000')}`;
const API_URL = `${VITE_BASE_URL}/api/book-slots`;

export const fetchBookSlots = createAsyncThunk(
  "bookSlots/fetchBookSlots",
  async () => {
    const { data } = await axios.get(API_URL);
    return data.bookSlots;
  }
);

export const addBookSlot = createAsyncThunk(
  "bookSlots/addBookSlot",
  async (slotData: any) => {
    const { data } = await axios.post(API_URL, slotData);
    return data.bookSlot;
  }
);

export const updateBookSlotStatus = createAsyncThunk(
  "bookSlots/updateBookSlotStatus",
  async ({ id, status }: any) => {
    const { data } = await axios.put(
      `${API_URL}/${id}`,
      { status }
    );

    return data.bookSlot;
  }
);

export const removeBookSlot = createAsyncThunk(
  "bookSlots/removeBookSlot",
  async (id: any) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  }
);

const bookSlotSlice = createSlice({
  name: "bookSlots",

  initialState: {
    bookSlotData: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchBookSlots.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchBookSlots.fulfilled, (state, action) => {
        state.loading = false;
        state.bookSlotData = action.payload;
      })

      .addCase(fetchBookSlots.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(addBookSlot.fulfilled, (state, action) => {
        state.bookSlotData.push(action.payload);
      })

      .addCase(updateBookSlotStatus.fulfilled, (state, action) => {
        const index = state.bookSlotData.findIndex(
          (item) => item._id === action.payload._id
        );

        if (index !== -1) {
          state.bookSlotData[index] = action.payload;
        }
      })

      .addCase(removeBookSlot.fulfilled, (state, action) => {
        state.bookSlotData = state.bookSlotData.filter(
          (item) => item._id !== action.payload
        );
      });
  },
});

export default bookSlotSlice.reducer;
