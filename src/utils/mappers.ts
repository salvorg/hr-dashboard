import { CANDIDATE_STATUSES } from '@/constants/statuses';
import { CandidateStatus } from '@/types/candidate';

export const normalizeStatus = (status: string): CandidateStatus => {
    if (status in CANDIDATE_STATUSES) {
        return status as CandidateStatus;
    }
    return 'new';
};