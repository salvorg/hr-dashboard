import {screen} from '@testing-library/react';
import {renderWithProviders} from '@/tests/test-utils';
import {CandidateList} from '@/components/CandidateList/CandidateList';
import {describe, expect, it, vi} from 'vitest';

vi.mock('@/components/CandidateCard/CandidateCard', () => ({
    CandidateCard: ({candidate}: { candidate: any }) => (
        <div data-testid="candidate-card">{candidate.name}</div>
    )
}));

describe('CandidateList Component', () => {
    const mockCandidates = [
        {id: '1', name: 'Иван Иванов', status: 'new', position: 'React Dev'},
        {id: '2', name: 'Петр Петров', status: 'invited', position: 'Node Dev'},
    ];

    it('отображает скелетоны во время загрузки', () => {
        renderWithProviders(<CandidateList/>, {
            preloadedState: {
                candidates: {
                    items: [],
                    currentCandidate: null,
                    isLoading: true,
                    isUpdatingStatus: false,
                    error: null,
                }
            }
        });

        const skeletons = document.querySelectorAll('.animate-pulse');
        expect(skeletons.length).toBe(6);
    });

    it('отображает сообщение "Никого не нашли", если список пуст', () => {
        renderWithProviders(<CandidateList/>, {
            preloadedState: {
                candidates: {
                    items: [],
                    currentCandidate: null,
                    isLoading: false,
                    isUpdatingStatus: false,
                    error: null,
                }
            }
        });

        expect(screen.getByText(/Никого не нашли/i)).toBeInTheDocument();
        expect(screen.getByText(/Попробуйте смягчить критерии/i)).toBeInTheDocument();
    });

    it('успешно рендерит список карточек кандидатов', () => {
        renderWithProviders(<CandidateList/>, {
            preloadedState: {
                candidates: {
                    items: mockCandidates as any,
                    currentCandidate: null,
                    isLoading: false,
                    isUpdatingStatus: false,
                    error: null,
                }
            }
        });

        const cards = screen.getAllByTestId('candidate-card');
        expect(cards).toHaveLength(2);
        expect(screen.getByText('Иван Иванов')).toBeInTheDocument();
        expect(screen.getByText('Петр Петров')).toBeInTheDocument();
    });
});