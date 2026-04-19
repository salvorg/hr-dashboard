import { CheckCircle2, AlertCircle, XCircle, LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

type CriteriaStatus = 'ok' | 'partial' | 'no';

const CRITERIA_MAP: Record<CriteriaStatus, { icon: LucideIcon; color: string; dot: string }> = {
    ok: {
        icon: CheckCircle2,
        color: 'text-emerald-600',
        dot: 'bg-emerald-500',
    },
    partial: {
        icon: AlertCircle,
        color: 'text-amber-600',
        dot: 'bg-amber-500',
    },
    no: {
        icon: XCircle,
        color: 'text-rose-600',
        dot: 'bg-rose-500',
    },
};

export const CriteriaSection = ({ criteria }: { criteria: string[][] }) => (
    <section className="bg-white border border-slate-200 rounded-lg">
        <div className="px-6 py-4 border-b border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900">
                Критерии оценки
            </h3>
        </div>
        <div className="divide-y divide-slate-100">
            {criteria.map((crit, idx) => {
                const status = crit[0] as CriteriaStatus;
                const config = CRITERIA_MAP[status] || CRITERIA_MAP.no;
                const Icon = config.icon;

                return (
                    <div
                        key={idx}
                        className="flex items-start gap-3 px-6 py-4 hover:bg-slate-50 transition-colors"
                    >
                        <div className="mt-0.5 flex items-center gap-2">
                            <div className={cn("w-2 h-2 rounded-full", config.dot)} />
                            <Icon className={cn("w-4 h-4", config.color)} />
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed">
                            {crit[1]}
                        </p>
                    </div>
                );
            })}
        </div>
    </section>
);