import {createSlice} from '@reduxjs/toolkit';
import {Candidate, CandidateStatus} from '@/types/candidate.ts';
import {fetchCandidateById, fetchCandidates, updateCandidateStatus} from "@/store/candidates/candidatesThunks.ts";
import {normalizeStatus} from "@/utils/mappers.ts";

interface CandidatesState {
    items: Candidate[];
    currentCandidate: Candidate | null;
    isLoading: boolean;
    isUpdatingStatus: boolean;
    error: string | null;
}

const initialState: CandidatesState = {
    items: [],
    currentCandidate: null,
    isLoading: false,
    isUpdatingStatus: false,
    error: null,
};

const candidatesSlice = createSlice({
    name: 'candidates',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCandidates.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchCandidates.fulfilled, (state, action) => {
                state.isLoading = false;
                state.items = action.payload.map((c) => ({
                    ...c,
                    status: normalizeStatus(c.status),
                }));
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
                if (action.payload) {
                    state.currentCandidate = {
                        ...action.payload,
                        status: normalizeStatus(action.payload.status),
                    };
                }
            })
            .addCase(fetchCandidateById.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });

        builder.addCase(updateCandidateStatus.pending, (state, action) => {
                state.isUpdatingStatus = true;

                const {id, status} = action.meta.arg;

                const candidate = state.items.find((c) => c.id === id);
                if (candidate) candidate.status = status as CandidateStatus;

                if (state.currentCandidate?.id === id) {
                    state.currentCandidate.status = status as CandidateStatus;
                }
            })
            .addCase(updateCandidateStatus.fulfilled, (state) => {
                state.isUpdatingStatus = false;
            })
            .addCase(updateCandidateStatus.rejected, (state, action) => {
                state.isUpdatingStatus = false;
                const payload = action.payload;

                if (payload) {
                    const { id, prevStatus } = payload;
                    const item = state.items.find((c) => c.id === id);
                    if (item) item.status = prevStatus;

                    if (state.currentCandidate?.id === id) {
                        state.currentCandidate.status = prevStatus;
                    }
                }
            });
    },
});

export const candidatesReducer = candidatesSlice.reducer;