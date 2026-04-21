import { VirtuosoGrid } from 'react-virtuoso';
import { useAppSelector } from '@/store/hooks';
import { selectFilteredCandidates } from '@/store/candidates/candidatesSelectors';
import { CandidateCard } from '@/components/CandidateCard/CandidateCard';
import { memo } from 'react';

const MemoizedCandidateCard = memo(CandidateCard);

export const VirtualCandidateList = () => {
    const candidates = useAppSelector(selectFilteredCandidates);

    return (
        <div className="w-full rounded-2xl overflow-hidden bg-slate-50">
            <VirtuosoGrid
                useWindowScroll // Используем скролл окна вместо внутреннего контейнера
                data={candidates}
                overscan={200}
                listClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                itemContent={(_index, candidate) => (
                    <div className="h-[170px]"> {/* Задай фиксированную высоту для теста */}
                        <MemoizedCandidateCard candidate={candidate} />
                    </div>
                )}
            />
        </div>
    );
};