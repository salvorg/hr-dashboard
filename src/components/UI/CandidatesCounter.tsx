import {useAppSelector} from "@/store/hooks.ts";
import {selectFilteredCandidates} from "@/store/candidates/candidatesSelectors.ts";

const CandidatesCounter = () => {
    const count = useAppSelector((state) => selectFilteredCandidates(state).length);
    return (
        <div className="text-sm text-slate-500">
            Найдено: <span className="font-semibold text-slate-900">{count}</span>
        </div>
    );
};

export default CandidatesCounter;