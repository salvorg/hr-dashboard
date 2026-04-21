import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/tests/test-utils';
import { Pagination } from '@/components/UI/Pagination';
import { describe, it, expect } from 'vitest';

describe('Pagination Component', () => {
    const renderPagination = (page: number, totalItems: number) => {
        return renderWithProviders(<Pagination />, {
            preloadedState: {
                filters: {
                    page,
                    limit: 10,
                    search: '',
                    status: 'all'
                },
                candidates: {
                    items: Array(totalItems).fill(null).map((_, i) => ({
                        id: String(i),
                        name: `Candidate ${i}`,
                        status: 'new'
                    })),
                    isLoading: false,
                    currentCandidate: null,
                    isUpdatingStatus: false,
                    error: null
                }
            }
        } as any);
    };

    it('возвращает null, если страниц <= 1', () => {
        const { container } = renderPagination(1, 5);
        expect(container.firstChild).toBeNull();
    });

    it('рендерит простую нумерацию, если страниц <= 7', () => {
        renderPagination(1, 50);

        const pageButtons = screen.getAllByRole('button').filter(b =>
            !isNaN(Number(b.textContent)) && b.textContent !== ''
        );
        expect(pageButtons).toHaveLength(5);
        expect(screen.queryByTestId('MoreHorizontal')).not.toBeInTheDocument();
    });

    it('логика "dots-end": когда мы в начале списка (страница 1, всего 10 страниц)', () => {
        renderPagination(1, 100);
        expect(screen.getByText('1')).toBeInTheDocument();
        expect(screen.getByText('5')).toBeInTheDocument();
        expect(screen.queryByText('6')).not.toBeInTheDocument();
        expect(screen.getByText('10')).toBeInTheDocument();
    });

    it('логика "dots-start": когда мы в конце списка (страница 10, всего 10 страниц)', () => {
        renderPagination(10, 100);
        expect(screen.getByText('1')).toBeInTheDocument();
        expect(screen.queryByText('5')).not.toBeInTheDocument();
        expect(screen.getByText('6')).toBeInTheDocument();
        expect(screen.getByText('10')).toBeInTheDocument();
    });

    it('логика "полная": когда мы в середине (страница 6, всего 15 страниц)', () => {
        renderPagination(6, 150);
        expect(screen.getByText('1')).toBeInTheDocument();
        expect(screen.getByText('5')).toBeInTheDocument();
        expect(screen.getByText('6')).toBeInTheDocument();
        expect(screen.getByText('7')).toBeInTheDocument();
        expect(screen.getByText('15')).toBeInTheDocument();
    });

    it('блокирует кнопку Prev на первой странице и Next на последней', () => {
        const { unmount } = renderPagination(1, 100);
        const allButtons = screen.getAllByRole('button');
        const prev = allButtons[0];
        const next = allButtons[allButtons.length - 1];

        expect(prev).toBeDisabled();
        expect(next).not.not.toBeDisabled();
        unmount();
        renderPagination(10, 100);

        const allButtonsNew = screen.getAllByRole('button');
        const nextNew = allButtonsNew[allButtonsNew.length - 1];

        expect(nextNew).toBeDisabled();
    });

    it('переключает страницу при клике на номер', async () => {
        const user = userEvent.setup();
        const { store } = renderPagination(1, 100);

        const pageTwo = screen.getByRole('button', { name: '2' });
        await user.click(pageTwo);

        expect(store.getState().filters.page).toBe(2);
    });
});