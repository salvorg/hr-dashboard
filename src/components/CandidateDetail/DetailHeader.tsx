import { Candidate, CandidateStatus } from '@/types/candidate';
import { cn } from '@/utils/cn';
import { CANDIDATE_STATUSES } from "@/constants/statuses.ts";

const VERDICT_STYLES = {
    'verdict-green': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'verdict-orange': 'bg-amber-100 text-amber-700 border-amber-200',
    'verdict-red': 'bg-rose-100 text-rose-700 border-rose-200',
    'default': 'bg-slate-100 text-slate-600 border-slate-200',
} as const;

export const DetailHeader = ({ candidate }: { candidate: Candidate }) => {
    const statusConfig =
        CANDIDATE_STATUSES[candidate.status as CandidateStatus] ||
        CANDIDATE_STATUSES.new;

    return (
        <section className="bg-white border border-slate-200 rounded-lg">
            <div className="px-6 py-5 border-b border-slate-200">
                <div className="flex items-start justify-between gap-6">
                    <div className="min-w-0 flex-1">
                        <h1 className="text-lg font-semibold text-slate-900 truncate">
                            {candidate.name}
                        </h1>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
                            <span>{candidate.pos_label}</span>
                            <span className="text-slate-300">•</span>
                            <span>
                                На позицию:{' '}
                                <span className="text-slate-700">
                                    {candidate.position}
                                </span>
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <div
                            className={cn(
                                "flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs",
                                statusConfig.bg,
                                statusConfig.border
                            )}
                        >
                            <div
                                className={cn(
                                    "w-2 h-2 rounded-full",
                                    statusConfig.color
                                )}
                            />
                            <span className={statusConfig.text}>
                                {statusConfig.label}
                            </span>
                        </div>
                        <div
                            className={cn(
                                "px-3 py-1.5 rounded-md text-xs border font-medium",
                                VERDICT_STYLES[
                                    candidate.vc as keyof typeof VERDICT_STYLES
                                    ] || VERDICT_STYLES.default
                            )}
                        >
                            {candidate.verdict}
                        </div>
                    </div>
                </div>
            </div>
            <div className="px-6 py-5 space-y-5">
                <div>
                    <div className="text-xs font-medium text-slate-400 mb-2">
                        Стек
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                        {candidate.stack.split(',').map((tech, i) => (
                            <span
                                key={i}
                                className="px-2 py-0.5 bg-slate-100 text-slate-700 text-xs rounded"
                            >
                                {tech.trim()}
                            </span>
                        ))}
                    </div>
                </div>
                <div>
                    <div className="text-xs font-medium text-slate-400 mb-2">
                        Summary
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                        {candidate.summary}
                    </p>
                </div>
            </div>
        </section>
    );
};