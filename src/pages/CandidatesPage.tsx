import {useEffect} from 'react';
import {useAppDispatch, useAppSelector} from '@/store/hooks';
import {fetchCandidates} from '@/store/candidates/candidatesThunks';
import {selectCandidatesError} from '@/store/candidates/candidatesSelectors';
import {useFilterSync} from '@/hooks/useFilterSync';
import {CandidateList} from '@/components/CandidateList/CandidateList';
import {FilterPanel} from "@/components/FilterPanel/FilterPanel.tsx";
import {Pagination} from "@/components/UI/Pagination.tsx";
import CandidatesCounter from "@/components/UI/CandidatesCounter.tsx";
import {toggleVirtualMode} from "@/store/filters/filtersSlice.ts";
import {Database, Layers} from "lucide-react";
import {VirtualCandidateList} from "@/components/CandidateList/VirtualCandidateList.tsx";

export default function CandidatesPage() {
    const dispatch = useAppDispatch();
    useFilterSync();
    const isVirtualMode = useAppSelector((state) => state.filters.isVirtualMode);

    useEffect(() => {
        dispatch(fetchCandidates(isVirtualMode));
    }, [dispatch, isVirtualMode]);

    const handleToggleMode = () => {
        dispatch(toggleVirtualMode());
    };

    const error = useAppSelector(selectCandidatesError);
    return (
        <div className="min-h-screen bg-slate-50 pb-12">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <h1 className="text-xl font-bold text-slate-900">Dashboard</h1>
                        <button
                            onClick={handleToggleMode}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200"
                        >
                            {isVirtualMode ? (
                                <><Layers className="w-3 h-3" /> Virtual Mode (120)</>
                            ) : (
                                <><Database className="w-3 h-3" /> Pagination Mode (25)</>
                            )}
                        </button>
                    </div>
                    <CandidatesCounter/>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                <section className="mb-8">
                    <FilterPanel/>
                </section>

                {error ? (
                    <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
                        Ошибка: {error}
                    </div>
                ) : (
                    <div className="flex flex-col gap-6">
                        {/* Условный рендеринг: либо пагинация, либо виртуальный список */}
                        {!isVirtualMode ? (
                            <>
                                <Pagination/>
                                <CandidateList/>
                                <Pagination/>
                            </>
                        ) : (
                            <VirtualCandidateList />
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}