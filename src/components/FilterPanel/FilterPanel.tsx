import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks.ts';
import { setSearch, setVerdict } from '@/store/filters/filtersSlice.ts';
import { useDebounce } from '@/hooks/useDebounce.ts';
import { VerdictType } from '@/types/candidate.ts';
import { Search } from 'lucide-react';
import { cn } from '@/utils/cn';

const VERDICT_OPTIONS: { label: string; value: VerdictType | 'ALL' }[] = [
    { label: 'Все', value: 'ALL' },
    { label: 'Подходит', value: 'ПОДХОДИТ' },
    { label: 'Частично', value: 'ЧАСТИЧНО' },
    { label: 'Не подходит', value: 'НЕ СООТВЕТСТВУЕТ' },
];

const FILTER_THEME = {
    panel: "bg-white border border-slate-200/80 shadow-sm",
    input: {
        base: "bg-slate-50 border-slate-200 text-slate-700 placeholder:text-slate-400",
        focus: "focus:bg-white focus:border-blue-400/50 focus:ring-4 focus:ring-blue-500/5",
    },
    segment: {
        wrapper: "bg-slate-100/80 border-slate-200/50",
        active: "bg-slate-900 text-white shadow-md shadow-slate-200",
        inactive: "text-slate-500 hover:text-slate-800 hover:bg-white/50",
    }
} as const;

export const FilterPanel = () => {
    const dispatch = useAppDispatch();
    const { search, verdict } = useAppSelector((state) => state.filters);

    const [searchString, setSearchString] = useState(search);
    const debouncedSearch = useDebounce(searchString, 300);

    useEffect(() => {
        dispatch(setSearch(debouncedSearch));
    }, [debouncedSearch, dispatch]);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchString(e.target.value);
    };

    return (
        <div className={cn(
            "p-3 rounded-xl flex flex-col md:flex-row gap-4 items-center justify-between",
            FILTER_THEME.panel
        )}>
            <div className="relative w-full md:w-80 group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                </div>
                <input
                    type="text"
                    className={cn(
                        "block w-full pl-10 pr-4 py-2 rounded-lg border text-[13px] font-medium transition-all outline-none",
                        FILTER_THEME.input.base,
                        FILTER_THEME.input.focus
                    )}
                    placeholder="Поиск по ФИО..."
                    value={searchString}
                    onChange={handleSearchChange}
                />
            </div>

            <div className={cn(
                "flex p-1 rounded-xl border w-full md:w-auto overflow-x-auto no-scrollbar",
                FILTER_THEME.segment.wrapper
            )}>
                {VERDICT_OPTIONS.map((option) => {
                    const isActive = verdict === option.value;
                    return (
                        <button
                            key={option.value}
                            onClick={() => dispatch(setVerdict(option.value))}
                            className={cn(
                                "flex-1 md:flex-none px-4 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 whitespace-nowrap",
                                isActive ? FILTER_THEME.segment.active : FILTER_THEME.segment.inactive
                            )}
                        >
                            {option.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};