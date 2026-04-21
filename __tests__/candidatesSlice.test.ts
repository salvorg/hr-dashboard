import {expect, it} from 'vitest';
import {candidatesReducer} from '@/store/candidates/candidatesSlice';
import {fetchCandidateById, fetchCandidates, updateCandidateStatus} from '@/store/candidates/candidatesThunks';

it('должен сохранить кандидатов при fetchCandidates.fulfilled', () => {
    const initialState = {
        items: [],
        currentCandidate: null,
        isLoading: true,
        isUpdatingStatus: false,
        error: null
    };

    const payload = [
        {id: '1', status: 'new', name: 'Test'}
    ] as any;

    const state = candidatesReducer(
        initialState,
        fetchCandidates.fulfilled(payload, '', true)
    );

    expect(state.isLoading).toBe(false);
    expect(state.items.length).toBe(1);
});

it('должен обработать ошибку fetchCandidates.rejected', () => {
    const state = candidatesReducer(
        undefined,
        fetchCandidates.rejected(null, '', true, 'Ошибка')
    );

    expect(state.isLoading).toBe(false);
    expect(state.error).toBe('Ошибка');
});

it('должен установить currentCandidate при fetchCandidateById.fulfilled', () => {
    const candidate = {id: '1', status: 'new', name: 'Test'} as any;

    const state = candidatesReducer(
        undefined,
        fetchCandidateById.fulfilled(candidate, '', '1')
    );

    expect(state.currentCandidate?.id).toBe('1');
});

it('должен обработать ошибку fetchCandidateById.rejected', () => {
    const state = candidatesReducer(
        undefined,
        fetchCandidateById.rejected(null, '', '1', 'Не найден')
    );

    expect(state.isLoading).toBe(false);
    expect(state.error).toBe('Не найден');
});

it('должен делать optimistic update при pending', () => {
    const initialState = {
        items: [{id: '1', status: 'new'}],
        currentCandidate: {id: '1', status: 'new'},
        isLoading: false,
        isUpdatingStatus: false,
        error: null
    } as any;

    const action = updateCandidateStatus.pending('', {
        id: '1',
        status: 'invited',
        prevStatus: 'new'
    });

    const state = candidatesReducer(initialState, action);

    expect(state.isUpdatingStatus).toBe(true);
    expect(state.items[0].status).toBe('invited');
    expect(state.currentCandidate?.status).toBe('invited');
});

it('должен завершать loading при fulfilled', () => {
    const state = candidatesReducer(
        {isUpdatingStatus: true} as any,
        updateCandidateStatus.fulfilled(
            {id: '1', status: 'invited'},
            '',
            {id: '1', status: 'invited', prevStatus: 'new'}
        )
    );

    expect(state.isUpdatingStatus).toBe(false);
});

it('должен откатить статус при rejected', () => {
    const initialState = {
        items: [{id: '1', status: 'invited'}],
        currentCandidate: {id: '1', status: 'invited'},
        isUpdatingStatus: true,
        error: null
    } as any;

    const action = updateCandidateStatus.rejected(
        null,
        '',
        {id: '1', status: 'invited', prevStatus: 'new'},
        {id: '1', prevStatus: 'new'}
    );

    const state = candidatesReducer(initialState, action);

    expect(state.isUpdatingStatus).toBe(false);
    expect(state.items[0].status).toBe('new');
    expect(state.currentCandidate?.status).toBe('new');
});

it('не должен падать если payload нет', () => {
    const initialState = {
        items: [{id: '1', status: 'invited'}],
        currentCandidate: {id: '1', status: 'invited'},
        isUpdatingStatus: true
    } as any;

    const action = updateCandidateStatus.rejected(
        null,
        '',
        {id: '1', status: 'invited', prevStatus: 'new'}
    );

    const state = candidatesReducer(initialState, action);

    expect(state.isUpdatingStatus).toBe(false);
});

it('не ломается если кандидат не найден', () => {
    const initialState = {
        items: [],
        currentCandidate: null,
        isUpdatingStatus: false
    } as any;

    const action = updateCandidateStatus.pending('', {
        id: '999',
        status: 'invited',
        prevStatus: 'new'
    });

    const state = candidatesReducer(initialState, action);

    expect(state.isUpdatingStatus).toBe(true);
});

it('не падает если currentCandidate отсутствует при pending', () => {
    const state = candidatesReducer(
        {
            items: [{id: '1', status: 'new'}],
            currentCandidate: null,
            isLoading: false,
            isUpdatingStatus: false,
            error: null
        } as any,
        updateCandidateStatus.pending('', {id: '1', status: 'invited', prevStatus: 'new'})
    );

    expect(state.items[0].status).toBe('invited');
});

it('не делает rollback если payload отсутствует', () => {
    const state = candidatesReducer(
        {
            items: [{id: '1', status: 'invited'}],
            currentCandidate: {id: '1', status: 'invited'},
            isUpdatingStatus: true
        } as any,
        updateCandidateStatus.rejected(null, '', {id: '1', status: 'invited', prevStatus: 'new'})
    );

    expect(state.isUpdatingStatus).toBe(false);
    expect(state.items[0].status).toBe('invited');
});

it('делает rollback если payload есть', () => {
    const state = candidatesReducer(
        {
            items: [{id: '1', status: 'invited'}],
            currentCandidate: {id: '1', status: 'invited'},
            isUpdatingStatus: true
        } as any,
        updateCandidateStatus.rejected(
            null,
            '',
            {id: '1', status: 'invited', prevStatus: 'new'},
            {id: '1', prevStatus: 'new'}
        )
    );

    expect(state.items[0].status).toBe('new');
    expect(state.currentCandidate?.status).toBe('new');
});

