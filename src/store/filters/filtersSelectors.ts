import { RootState } from '@/store';

export const selectSearch = (state: RootState) => state.filters.search;
export const selectVerdict = (state: RootState) => state.filters.verdict;
export const selectPage = (state: RootState) => state.filters.page;