export const CANDIDATE_STATUSES = {
    new: {
        label: 'Новый',
        color: 'bg-blue-500',
        text: 'text-blue-600',
        bg: 'bg-blue-50',
        border: 'border-blue-100',
    },
    review: {
        label: 'На рассмотрении',
        color: 'bg-amber-500',
        text: 'text-amber-600',
        bg: 'bg-amber-50',
        border: 'border-amber-100',
    },
    invited: {
        label: 'Приглашён',
        color: 'bg-emerald-500',
        text: 'text-emerald-600',
        bg: 'bg-emerald-50',
        border: 'border-emerald-100',
    },
    rejected: {
        label: 'Отклонён',
        color: 'bg-rose-500',
        text: 'text-rose-600',
        bg: 'bg-rose-50',
        border: 'border-rose-100',
    },
} as const;