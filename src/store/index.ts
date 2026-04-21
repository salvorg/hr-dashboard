import { configureStore } from '@reduxjs/toolkit';
import {candidatesReducer} from "@/store/candidates/candidatesSlice.ts";
import {filtersReducer} from "@/store/filters/filtersSlice.ts";

export const store = configureStore({
    reducer: {
        candidates: candidatesReducer,
        filters: filtersReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;