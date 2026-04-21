import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateCandidateStatus } from '@/store/candidates/candidatesThunks';
import { CandidateStatus } from '@/types/candidate';
import { CANDIDATE_STATUSES } from '@/constants/statuses';
import { toast } from 'sonner';
import {cn} from "@/utils/cn.ts";

export const StatusSelect = ({ id, status }: { id: string; status: CandidateStatus }) => {
    const dispatch = useAppDispatch();
    const isUpdating = useAppSelector((state) => state.candidates.isUpdatingStatus);
    const config = CANDIDATE_STATUSES[status];
    console.log('current status ', status);

    const handleChange = async (next: CandidateStatus) => {
        if (next === status) return;

        try {
            toast.success(`Статус изменен на "${CANDIDATE_STATUSES[next].label}"`);
            await dispatch(updateCandidateStatus({
                id,
                status: next,
                prevStatus: status
            })).unwrap();

        } catch {
            toast.error('Ошибка при сохранении статуса');
        }
    };

    return (
        <div className="relative inline-block w-full sm:w-48">
            <select
                value={status}
                disabled={isUpdating}
                onChange={(e) => handleChange(e.target.value as CandidateStatus)}
                className={cn(
                    "appearance-none w-full px-3 py-1.5 rounded-md text-xs border font-medium uppercase tracking-widest cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed",
                    config.bg,
                    config.border,
                    config.text
                )}
            >
                {(Object.keys(CANDIDATE_STATUSES) as CandidateStatus[]).map((key) => (
                    <option key={key} value={key} className="bg-white text-slate-900 font-sans normal-case tracking-normal">
                        {CANDIDATE_STATUSES[key].label}
                    </option>
                ))}
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none opacity-50">
                <div className={cn("w-1.5 h-1.5 border-r-2 border-b-2 rotate-45", config.text.replace('text', 'border'))} />
            </div>
        </div>
    );
};