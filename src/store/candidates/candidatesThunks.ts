import { createAsyncThunk } from '@reduxjs/toolkit';
import { CandidateService } from '@/services/api';
import {Candidate, CandidateStatus} from '@/types/candidate.ts';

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

export const updateCandidateStatus = createAsyncThunk<
    { id: string; status: CandidateStatus },
    { id: string; status: CandidateStatus; prevStatus: CandidateStatus }, // Добавляем prevStatus в аргументы
    { rejectValue: { id: string; prevStatus: CandidateStatus } }
>(
    'candidates/updateStatus',
    async ({ id, status, prevStatus }, { rejectWithValue }) => {
        try {
            await CandidateService.updateStatus();
            return { id, status };
        } catch {
            console.log('API Error. Rollback to:', prevStatus);
            return rejectWithValue({
                id,
                prevStatus: prevStatus,
            });
        }
    }
);