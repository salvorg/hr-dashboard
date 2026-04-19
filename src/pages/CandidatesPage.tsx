import {useEffect} from 'react';
import {useAppDispatch, useAppSelector} from '@/store/hooks';
import {fetchCandidates} from '@/store/candidates/candidatesThunks';
import {selectCandidatesError} from '@/store/candidates/candidatesSelectors';
import {useFilterSync} from '@/hooks/useFilterSync';
import {CandidateList} from '@/components/CandidateList/CandidateList';
import {FilterPanel} from "@/components/FilterPanel/FilterPanel.tsx";
import {Pagination} from "@/components/UI/Pagination.tsx";
import CandidatesCounter from "@/components/UI/CandidatesCounter.tsx";

export default function CandidatesPage() {
    const dispatch = useAppDispatch();
    useFilterSync();

    useEffect(() => {
        dispatch(fetchCandidates(false));
    }, [dispatch]);

    const error = useAppSelector(selectCandidatesError);
    return (
        <div className="min-h-screen bg-slate-50 pb-12">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <h1 className="text-xl font-bold text-slate-900">Dashboard</h1>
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
                        <Pagination/>
                        <CandidateList/>
                        <Pagination/>
                    </div>
                )}
            </main>
        </div>
    );
}