import { createAsyncThunk } from '@reduxjs/toolkit';
import { CandidateService } from '@/services/api';
import { Candidate } from '@/types/candidate.ts';

export const fetchCandidates = createAsyncThunk<
    Candidate[],
    boolean,
    { rejectValue: string }
>(
    'candidates/fetchAll',
    async (isLarge, { rejectWithValue }) => {
        try {
            return await CandidateService.getAll(isLarge);
        } catch (error) {
            console.error(error);
            return rejectWithValue('Не удалось загрузить список кандидатов');
        }
    }
);