import {configureStore} from '@reduxjs/toolkit';
import profileReducer from '../features/profileSlice';
import imageReducer from '../features/designSlice';
import orderReducer from '../features/orderSlice';
import bookSliceReducer from "../features/bookSlotSlice";
import slotTimeReducer from "../features/slotTimingSlice";

export const store = configureStore({
    reducer: {
        profile: profileReducer,
        design: imageReducer,
        orders: orderReducer,
        bookSlots: bookSliceReducer,
        slot: slotTimeReducer,
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
