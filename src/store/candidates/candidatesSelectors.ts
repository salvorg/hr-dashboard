import { RootState } from '@/store';

export const selectCandidatesState = (state: RootState) => state.candidates;

export const selectAllCandidates = (state: RootState) => state.candidates.items;
export const selectIsCandidatesLoading = (state: RootState) => state.candidates.isLoading;
export const selectCandidatesError = (state: RootState) => state.candidates.error;