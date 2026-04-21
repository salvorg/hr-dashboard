import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import type { RootState } from '@/store';
import { candidatesReducer } from '@/store/candidates/candidatesSlice';
import { filtersReducer } from '@/store/filters/filtersSlice';

interface ExtendedRenderOptions extends Omit<RenderOptions, 'queries'> {
    preloadedState?: Partial<RootState>;
    store?: ReturnType<typeof setupStore>;
    initialEntries?: string[];
}

export function setupStore(preloadedState?: Partial<RootState>) {
    return configureStore({
        reducer: {
            candidates: candidatesReducer,
            filters: filtersReducer,
        },
        preloadedState: preloadedState as any,
    });
}

export function renderWithProviders(
    ui: ReactElement,
    {
        preloadedState = {},
        store = setupStore(preloadedState),
        initialEntries = ['/'],
        ...renderOptions
    }: ExtendedRenderOptions = {}
) {
    function Wrapper({ children }: { children: React.ReactNode }) {
        return (
            <Provider store={store}>
                <MemoryRouter initialEntries={initialEntries}>
                    {children}
                </MemoryRouter>
            </Provider>
        );
    }

    return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
}

export * from '@testing-library/react';