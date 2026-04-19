import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setVerdict, setSearch, setPage } from '@/store/filters/filtersSlice';
import { VerdictType } from '@/types/candidate';

export const useFilterSync = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const dispatch = useAppDispatch();
    const filters = useAppSelector((state) => state.filters);

    useEffect(() => {
        const querySearch = searchParams.get('q') || '';
        const queryVerdict = searchParams.get('verdict') as VerdictType | 'ALL' || 'ALL';
        const queryPage = Number(searchParams.get('page')) || 1;

        if (querySearch) dispatch(setSearch(querySearch));
        if (queryVerdict) dispatch(setVerdict(queryVerdict));
        if (queryPage) dispatch(setPage(queryPage));
    }, []);

    useEffect(() => {
        const params: Record<string, string> = {};

        if (filters.search) params.q = filters.search;
        if (filters.verdict !== 'ALL') params.verdict = filters.verdict;
        if (filters.page > 1) params.page = String(filters.page);

        setSearchParams(params, { replace: true });
    }, [filters, setSearchParams]);
};