import { memo } from 'react';
import { CandidateCard } from '@/components/CandidateCard/CandidateCard';
import {useAppSelector} from "@/store/hooks.ts";
import {selectIsCandidatesLoading, selectPagedCandidates} from "@/store/candidates/candidatesSelectors.ts";

const CandidateSkeleton = () => (
    <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm animate-pulse">
        <div className="flex justify-between mb-4">
            <div className="space-y-2 w-full">
                <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                <div className="h-3 bg-slate-100 rounded w-1/2"></div>
            </div>
            <div className="h-6 bg-slate-100 rounded w-16"></div>
        </div>
        <div className="space-y-3">
            <div className="h-3 bg-slate-100 rounded w-full"></div>
            <div className="h-3 bg-slate-100 rounded w-full"></div>
            <div className="h-3 bg-slate-100 rounded w-2/3"></div>
        </div>
    </div>
);

const MemoizedCandidateCard = memo(CandidateCard);

export const CandidateList = () => {
    const items = useAppSelector(selectPagedCandidates);
    const isLoading = useAppSelector(selectIsCandidatesLoading);

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => <CandidateSkeleton key={i} />)}
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-100">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold text-slate-900">Никого не нашли</h3>
                <p className="text-slate-500">Попробуйте смягчить критерии поиска</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {items.map((candidate) => (
                <MemoizedCandidateCard key={candidate.id} candidate={candidate} />
            ))}
        </div>
    );
};