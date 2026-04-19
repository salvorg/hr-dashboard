import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchCandidateById } from '@/store/candidates/candidatesThunks';
import { ArrowLeft } from 'lucide-react';
import {
    selectCurrentCandidate,
    selectIsCandidatesLoading,
} from '@/store/candidates/candidatesSelectors.ts';
import NotFoundPage from '@/pages/NotFoundPage.tsx';
import { DetailHeader } from '@/components/CandidateDetail/DetailHeader.tsx';
import { DetailSidebar } from '@/components/CandidateDetail/DetailSidebar.tsx';
import { CriteriaSection } from '@/components/CandidateDetail/CriteriaSection.tsx';
import { ExperienceTimeline } from '@/components/CandidateDetail/ExperienceTimeline.tsx';
import {CANDIDATE_STATUSES} from "@/constants/statuses.ts";
import {CandidateStatus} from "@/types/candidate.ts";

export default function CandidateDetailPage() {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const candidate = useAppSelector(selectCurrentCandidate);
    const isLoading = useAppSelector(selectIsCandidatesLoading);

    useEffect(() => {
        if (id) dispatch(fetchCandidateById(id));
    }, [id, dispatch]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-slate-50">
                <div className="max-w-6xl mx-auto px-4 py-6 space-y-6 animate-pulse">
                    <div className="h-10 bg-slate-200 rounded w-40" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        <div className="lg:col-span-8 space-y-6">
                            <div className="h-40 bg-slate-200 rounded-lg" />
                            <div className="h-48 bg-slate-200 rounded-lg" />
                            <div className="h-64 bg-slate-200 rounded-lg" />
                        </div>

                        <div className="lg:col-span-4 space-y-4">
                            <div className="h-40 bg-slate-200 rounded-lg" />
                            <div className="h-32 bg-slate-200 rounded-lg" />
                            <div className="h-40 bg-slate-200 rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!candidate) return <NotFoundPage />;

    const statusConfig =
        CANDIDATE_STATUSES[candidate.status as CandidateStatus] ||
        CANDIDATE_STATUSES.new;

    return (
        <div className="min-h-screen bg-slate-50">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
                <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Назад к списку
                    </button>

                    <div className="text-xs text-slate-500">
                        Статус:{' '}
                        <span className="text-slate-900 font-medium">
                            {statusConfig.label}
                        </span>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 py-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-8 space-y-6">
                        <DetailHeader candidate={candidate} />
                        <CriteriaSection criteria={candidate.criteria} />
                        <ExperienceTimeline exp={candidate.exp} />
                    </div>
                    <DetailSidebar candidate={candidate} />
                </div>
            </main>
        </div>
    );
}