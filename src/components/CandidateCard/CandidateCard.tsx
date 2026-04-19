import { useNavigate } from 'react-router-dom';
import { Briefcase, ChevronRight, Layers, MapPin } from 'lucide-react';
import { Candidate } from '@/types/candidate.ts';
import { cn } from '@/utils/cn';

const CARD_CONFIG = {
    container: {
        base: "group relative bg-white rounded-xl border border-slate-200/80 p-4 shadow-sm overflow-hidden cursor-pointer",
        hover: "hover:shadow-lg hover:shadow-slate-200/50 hover:border-blue-300/40 hover:-translate-y-0.5",
        transition: "transition-all duration-300",
    },
    accent: {
        leftLine: "absolute left-0 top-1/4 bottom-1/4 w-[2px] bg-slate-200 group-hover:bg-blue-500 transition-all duration-500",
        hoverGradient: "absolute inset-0 bg-gradient-to-r from-blue-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500",
    },
    text: {
        title: "font-semibold text-slate-800 text-[15px] leading-none group-hover:text-blue-600 transition-colors",
        label: "text-[9px] font-semibold uppercase tracking-widest text-slate-400",
        value: "text-xs font-semibold text-slate-700",
    },
    verdicts: {
        'verdict-green': 'bg-emerald-50 text-emerald-700 border-emerald-200/50 shadow-sm shadow-emerald-100/30',
        'verdict-orange': 'bg-amber-50 text-amber-700 border-amber-200/50 shadow-sm shadow-amber-100/30',
        'verdict-red': 'bg-rose-50 text-rose-700 border-rose-200/50 shadow-sm shadow-rose-100/30',
        'default': 'bg-slate-50 text-slate-400 border-slate-200',
    }
} as const;

interface CandidateCardProps {
    candidate: Candidate;
}

export const CandidateCard = ({ candidate }: CandidateCardProps) => {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/candidate/${candidate.id}`)}
            className={cn(
                CARD_CONFIG.container.base,
                CARD_CONFIG.container.hover,
                CARD_CONFIG.container.transition
            )}
        >
            <div className={CARD_CONFIG.accent.hoverGradient} />
            <div className={CARD_CONFIG.accent.leftLine} />

            <div className="relative z-10 flex flex-col gap-3">
                <div className="flex items-start gap-4">
                    <div className="flex-1 min-w-0">
                        <div>
                            <h3 className={CARD_CONFIG.text.title}>
                                {candidate.name}
                            </h3>
                            <div className="flex items-center gap-1 mt-1.5 text-slate-400">
                                <MapPin className="w-3 h-3" />
                                <span className="text-[10px] font-semibold uppercase tracking-wider mt-1">{candidate.city}</span>
                            </div>
                        </div>
                    </div>

                    <span className={cn(
                        "shrink-0 px-2 py-0.5 rounded-md text-[9px] font-semibold uppercase tracking-wider border transition-colors",
                        CARD_CONFIG.verdicts[candidate.vc as keyof typeof CARD_CONFIG.verdicts] || CARD_CONFIG.verdicts.default
                    )}>
                        {candidate.verdict}
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-4 py-2.5 border-y border-slate-50 group-hover:border-blue-50 transition-colors">
                    <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5">
                            <Briefcase className="w-3 h-3 text-slate-400" />
                            <span className={CARD_CONFIG.text.label}>Опыт</span>
                        </div>
                        <span className={cn(CARD_CONFIG.text.value, "pl-4.5")}>{candidate.total_exp}</span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5">
                            <Layers className="w-3 h-3 text-slate-400" />
                            <span className={CARD_CONFIG.text.label}>Стек</span>
                        </div>
                        <div className="flex gap-1 pl-4.5">
                            {candidate.stack.split(',').slice(0, 2).map((tech, idx) => (
                                <span key={idx} className="text-[10px] font-semibold text-slate-600">
                                    {tech.trim()}{idx === 0 && candidate.stack.split(',').length > 1 ? ',' : ''}
                                </span>
                            ))}
                            {candidate.stack.split(',').length > 2 && (
                                <span className="text-[10px] text-blue-500 font-semibold">+</span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="relative flex">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping opacity-40" />
                        </div>
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-tight">Активен</span>
                    </div>

                    <div className="flex items-center gap-1 text-blue-600 group-hover:translate-x-1 transition-all duration-300">
                        <span className="text-[10px] font-semibold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                            Детали
                        </span>
                        <ChevronRight className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </div>
    );
};