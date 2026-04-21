import { RootState } from '@/store';
import {createSelector} from "@reduxjs/toolkit";
import {selectPage, selectSearch, selectVerdict} from "@/store/filters/filtersSelectors.ts";

export const selectAllCandidates = (state: RootState) => state.candidates.items;
export const selectCurrentCandidate = (state: RootState) => state.candidates.currentCandidate;
export const selectIsCandidatesLoading = (state: RootState) => state.candidates.isLoading;
export const selectCandidatesError = (state: RootState) => state.candidates.error;

export const selectFilteredCandidates = createSelector(
    [selectAllCandidates, selectSearch, selectVerdict],
    (candidates, search, verdict) => {
        if (!candidates) return [];

        const lowerSearch = search.toLowerCase();
        return candidates.filter((item) => {
            const matchesSearch = item.name.toLowerCase().includes(lowerSearch);
            const matchesVerdict = verdict === 'ALL' || item.verdict === verdict;
            return matchesSearch && matchesVerdict;
        });
    }
);

export const selectPagedCandidates = createSelector(
    [selectFilteredCandidates, selectPage],
    (filteredItems, page) => {
        console.log('Calculating: Pagination');
        const itemsPerPage = 10;
        const start = (page - 1) * itemsPerPage;
        return filteredItems.slice(start, start + itemsPerPage);
    }
);