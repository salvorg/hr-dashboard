import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { cn } from '@/utils/cn';
import { useMemo } from "react";
import {useAppDispatch, useAppSelector} from "@/store/hooks.ts";
import {selectFilteredCandidates} from "@/store/candidates/candidatesSelectors.ts";
import {selectPage} from "@/store/filters/filtersSelectors.ts";
import {setPage} from "@/store/filters/filtersSlice.ts";

const UI_THEME = {
    button: {
        nav: "text-slate-400 disabled:opacity-20 hover:bg-slate-50 hover:text-blue-600",
        pageActive: "bg-slate-900 text-white shadow-md shadow-slate-200",
        pageInactive: "text-slate-500 hover:bg-slate-100 hover:text-slate-900",
    },
    surface: {
        wrapper: "bg-white border border-slate-200/80 shadow-sm",
    },
    text: {
        dots: "text-slate-300",
    }
} as const;

const ITEMS_PER_PAGE = 10;

export const Pagination = () => {
    const dispatch = useAppDispatch();
    const currentPage = useAppSelector(selectPage);
    const totalItems = useAppSelector((state) => selectFilteredCandidates(state).length);

    const onPageChange = (newPage: number) => dispatch(setPage(newPage))

    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

    const visiblePages = useMemo(() => {
        if (totalPages <= 1) return [];
        const pages: (number | string)[] = [];

        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            pages.push(1);

            if (currentPage > 4) {
                pages.push('dots-start');
            } else {
                for (let i = 2; i <= 3; i++) pages.push(i);
            }

            if (currentPage <= 4) {
                for (let i = 2; i <= 5; i++) if (!pages.includes(i)) pages.push(i);
                pages.push('dots-end');
            } else if (currentPage >= totalPages - 3) {
                pages.push('dots-start');
                for (let i = totalPages - 4; i <= totalPages - 1; i++) if (!pages.includes(i)) pages.push(i);
            } else {
                pages.push(currentPage - 1, currentPage, currentPage + 1);
                pages.push('dots-end');
            }

            pages.push(totalPages);
        }

        return Array.from(new Set(pages)).sort((a, b) => {
            if (typeof a === 'string' || typeof b === 'string') return 0;
            return a - b;
        });
    }, [currentPage, totalPages]);

    const dynamicMinW = useMemo(() =>
            Math.min(totalPages, 7) * 32 + (Math.min(totalPages, 7) - 1) * 4,
        [totalPages]);

    if (totalPages <= 1) return null;

    return (
        <div className="flex justify-center items-center my-6 select-none font-sans">
            <div className={cn("flex items-center gap-1 p-1 rounded-xl", UI_THEME.surface.wrapper)}>
                <button
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    className={cn(
                        "flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200",
                        UI_THEME.button.nav
                    )}
                >
                    <ChevronLeft className="w-4 h-4" />
                </button>

                <div
                    className="flex items-center justify-center transition-all duration-300"
                    style={{ minWidth: `${dynamicMinW}px` }}
                >
                    <div className="flex items-center gap-1">
                        {visiblePages.map((page, idx) => {
                            if (typeof page === 'string') {
                                return (
                                    <div
                                        key={`dots-${idx}`}
                                        className={cn("w-8 h-8 pb-1 flex items-end justify-center", UI_THEME.text.dots)}
                                    >
                                        <MoreHorizontal className="w-3.5 h-3.5" />
                                    </div>
                                );
                            }

                            const isActive = currentPage === page;

                            return (
                                <button
                                    key={page}
                                    onClick={() => onPageChange(page)}
                                    className={cn(
                                        "relative w-8 h-8 rounded-lg text-[12px] font-black transition-all duration-200",
                                        isActive ? UI_THEME.button.pageActive : UI_THEME.button.pageInactive
                                    )}
                                >
                                    {page}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <button
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                    className={cn(
                        "flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200",
                        UI_THEME.button.nav
                    )}
                >
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};