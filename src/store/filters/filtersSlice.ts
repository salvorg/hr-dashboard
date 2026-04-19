import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { VerdictType } from '@/types/candidate';
interface FiltersState {
    search: string;
    verdict: VerdictType | 'ALL';
    sortBy: 'name' | 'experience' | 'date';
    page: number;
}

const initialState: FiltersState = {
    search: '',
    verdict: 'ALL',
    sortBy: 'name',
    page: 1,
};

const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setSearch: (state, action: PayloadAction<string>) => {
            state.search = action.payload;
            state.page = 1;
        },
        setVerdict: (state, action: PayloadAction<VerdictType | 'ALL'>) => {
            state.verdict = action.payload;
            state.page = 1;
        },
        setPage: (state, action: PayloadAction<number>) => {
            state.page = action.payload;
        },
    },
});

export const { setSearch, setVerdict, setPage } = filtersSlice.actions;
export const filtersReducer = filtersSlice.reducer;