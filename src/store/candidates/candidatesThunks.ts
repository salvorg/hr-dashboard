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
        } catch {
            return rejectWithValue('Не удалось загрузить список кандидатов');
        }
    }
);

export const fetchCandidateById = createAsyncThunk(
    'candidates/fetchById',
    async (id: string, { rejectWithValue }) => {
        try {
            const data = await CandidateService.getById(id);
            if (!data) return rejectWithValue('Кандидат не найден');
            return data;
        } catch {
            return rejectWithValue('Ошибка при загрузке данных');
        }
    }
);