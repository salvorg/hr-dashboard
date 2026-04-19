import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Candidate, CandidateStatus } from '@/types/candidate.ts';
import {fetchCandidateById, fetchCandidates} from "@/store/candidates/candidatesThunks.ts";

interface CandidatesState {
    items: Candidate[];
    currentCandidate: Candidate | null;
    isLoading: boolean;
    error: string | null;
}

const initialState: CandidatesState = {
    items: [],
    currentCandidate: null,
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

        builder
            .addCase(fetchCandidateById.pending, (state) => {
                state.isLoading = true;
                state.currentCandidate = null;
            })
            .addCase(fetchCandidateById.fulfilled, (state, action) => {
                state.isLoading = false;
                state.currentCandidate = action.payload;
            })
            .addCase(fetchCandidateById.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });
    },
});

export const { updateCandidateStatus } = candidatesSlice.actions;
export const candidatesReducer = candidatesSlice.reducer;