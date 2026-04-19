import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Candidate, CandidateStatus } from '@/types/candidate.ts';
import {fetchCandidates} from "@/store/candidates/candidatesThunks.ts";

interface CandidatesState {
    items: Candidate[];
    isLoading: boolean;
    error: string | null;
}

const initialState: CandidatesState = {
    items: [],
    isLoading: false,
    error: null,
};

const candidatesSlice = createSlice({
    name: 'candidates',
    initialState,
    reducers: {
        updateCandidateStatus: (
            state,
            action: PayloadAction<{ id: string; status: CandidateStatus }>
        ) => {
            const candidate = state.items.find(c => c.id === action.payload.id);
            if (candidate) {
                candidate.status = action.payload.status;
            }
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCandidates.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchCandidates.fulfilled, (state, action) => {
                state.isLoading = false;
                state.items = action.payload;
            })
            .addCase(fetchCandidates.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload ?? 'Произошла ошибка';
            });
    },
});

export const { updateCandidateStatus } = candidatesSlice.actions;
export const candidatesReducer = candidatesSlice.reducer;