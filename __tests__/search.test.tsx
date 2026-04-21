import {act, fireEvent, screen} from '@testing-library/react';
import {renderWithProviders} from '@/tests/test-utils';
import CandidatesPage from '@/pages/CandidatesPage';
import {describe, expect, it, vi} from 'vitest';

describe('Candidates Search', () => {
    it('должен обновлять список после ввода в поиск (debounce)', async () => {
        vi.useFakeTimers();
        renderWithProviders(<CandidatesPage />);

        const searchInput = screen.getByPlaceholderText(/поиск/i);
        fireEvent.change(searchInput, { target: { value: 'Иванов' } });

        act(() => {
            vi.advanceTimersByTime(300);
        });

        expect(screen.queryByText('Петров')).not.toBeInTheDocument();
        vi.useRealTimers();
    });
});