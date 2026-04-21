import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/tests/test-utils';
import CandidateDetailPage from '@/pages/CandidateDetailPage';
import { describe, it, expect, vi } from 'vitest';
import { CandidateService } from '@/services/api';
import {Candidate} from "@/types/candidate.ts";

const mockCandidate = {
    id: 'ivanov',
    name: 'Иванов Иван Иванович',
    status: 'new',
    position: 'react-middle',
    pos_label: 'React — ведущий программист',
    stack: 'React, TypeScript, Redux',
    verdict: 'ЧАСТИЧНО',
    vc: 'verdict-orange',
    file: 'Ivanov.pdf',
    email: 'ivanov@email.com',
    tg: '@ivanov_dev',
    city: 'Бишкек',
    total_exp: '3.5 г.',
    exp: [],
    criteria: [],
    questions: [],
    summary: 'Тестовое описание',
    createdAt: '2026-04-10T10:00:00Z'
};

describe('Status Change Flow (real thunk)', () => {
    it('должен менять статус кандидата (optimistic update + success)', async () => {
        const user = userEvent.setup();

        vi.spyOn(CandidateService, 'updateStatus').mockResolvedValue(undefined);

        const { store } = renderWithProviders(
            <CandidateDetailPage />,
            {
                preloadedState: {
                    candidates: {
                        items: [mockCandidate as any],
                        currentCandidate: mockCandidate as any,
                        isLoading: false,
                        isUpdatingStatus: false,
                        error: null
                    },
                    filters: { search: '', verdict: 'ALL', page: 1 }
                },
                initialEntries: ['/candidate/ivanov']
            }
        );

        const select = await screen.findByRole('combobox');

        await user.selectOptions(select, 'invited');
        expect(select).toHaveValue('invited');

        await waitFor(() => {
            const state = store.getState();
            expect(state.candidates.currentCandidate?.status).toBe('invited');
        });
        expect(CandidateService.updateStatus).toHaveBeenCalled();
    });

    it('должен откатить статус при ошибке API', async () => {
        const user = userEvent.setup();

        vi.spyOn(CandidateService, 'updateStatus').mockRejectedValue(new Error());

        const { store } = renderWithProviders(<CandidateDetailPage />, {
            preloadedState: {
                candidates: {
                    items: [mockCandidate as any],
                    currentCandidate: mockCandidate as any,
                    isLoading: false,
                    isUpdatingStatus: false,
                    error: null
                },
                filters: { search: '', verdict: 'ALL', page: 1 }
            },
            initialEntries: ['/candidate/ivanov']
        });

        const select = await screen.findByRole('combobox');
        await user.selectOptions(select, 'invited');
        await waitFor(() => {
            expect(store.getState().candidates.currentCandidate?.status).toBe('new');
        });
    });
});