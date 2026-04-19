import {CANDIDATE_STATUSES} from "@/constants/statuses.ts";

export type CandidateStatus = keyof typeof CANDIDATE_STATUSES;
export type VerdictType = 'ПОДХОДИТ' | 'ЧАСТИЧНО' | 'НЕ СООТВЕТСТВУЕТ';
export type VerdictColor = 'verdict-green' | 'verdict-orange' | 'verdict-red';

export type ExperienceEntry = [string, string, string, string];

export type CriterionStatus = 'ok' | 'partial' | 'no';
export type CriterionEntry = [CriterionStatus, string];

export interface Candidate {
    id: string;
    name: string;
    position: string;
    pos_label: string;
    file: string;
    email: string;
    phone: string | null;
    city: string;
    tg: string;
    exp: ExperienceEntry[];
    total_exp: string;
    stack: string;
    edu: string;
    verdict: VerdictType;
    vc: VerdictColor;
    criteria: CriterionEntry[];
    summary: string;
    questions: string[];
    status: CandidateStatus;
    createdAt: string;
}