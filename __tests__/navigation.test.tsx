import {screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {renderWithProviders} from '@/tests/test-utils';
import {AppRoutes} from '@/routes';
import {beforeEach, describe, expect, it, vi} from 'vitest';
import {CandidateService} from '@/services/api';

vi.mock('@/services/api', () => {
    return {
        CandidateService: {
            getAll: vi.fn(),
            getById: vi.fn(),
            updateStatus: vi.fn(),
        },
    };
});

describe('Navigation Integration (prod)', () => {
    beforeEach(() => {
        vi.clearAllMocks();

        (CandidateService.getAll as any).mockResolvedValue([
            {
                "id": "ivanov",
                "name": "Иванов Иван Иванович",
                "position": "react-middle",
                "pos_label": "React — ведущий программист",
                "file": "Ivanov.pdf",
                "email": "ivanov@email.com",
                "phone": "+7 999 123-45-67",
                "city": "Бишкек",
                "tg": "@ivanov_dev",
                "exp": [
                    ["2022-01 — н.в.", "TechCorp", "Frontend Developer", "2 г."],
                    ["2020-06 — 2021-12", "StartupHub", "Junior Developer", "1.5 г."]
                ],
                "total_exp": "~3.5 г.",
                "stack": "React, TypeScript, Redux, REST API, Jest, HTML5, CSS3",
                "edu": "КНУ, Информатика, 2020",
                "verdict": "ЧАСТИЧНО",
                "vc": "verdict-orange",
                "criteria": [
                    ["ok", "React 18, TypeScript — есть (3.5 года коммерческой разработки)"],
                    ["ok", "REST API — есть (интеграции с backend-сервисами)"],
                    ["partial", "Redux Toolkit — использовал Vuex, переход в процессе"],
                    ["no", "Next.js — не указан в резюме"],
                    ["ok", "Jest, React Testing Library — есть опыт написания тестов"],
                    ["partial", "Tailwind — использовал SCSS, с Tailwind не работал"]
                ],
                "summary": "Фронтенд-разработчик с опытом React 3.5 года. Работал с Redux, TypeScript, REST API. Есть опыт написания тестов. Не указан Next.js, ограниченный опыт с Tailwind. Готов изучать новые технологии.",
                "questions": [
                    "Redux Toolkit — какой опыт работы с RTK Query?",
                    "Next.js — готовы ли изучать SSR/SSG?",
                    "React Testing Library — какие паттерны тестирования используете?"
                ],
                "status": "new",
                "createdAt": "2026-04-10T10:00:00Z"
            },
        ]);

        (CandidateService.getById as any).mockResolvedValue({
            "id": "ivanov",
            "name": "Иванов Иван Иванович",
            "position": "react-middle",
            "pos_label": "React — ведущий программист",
            "file": "Ivanov.pdf",
            "email": "ivanov@email.com",
            "phone": "+7 999 123-45-67",
            "city": "Бишкек",
            "tg": "@ivanov_dev",
            "exp": [
                ["2022-01 — н.в.", "TechCorp", "Frontend Developer", "2 г."],
                ["2020-06 — 2021-12", "StartupHub", "Junior Developer", "1.5 г."]
            ],
            "total_exp": "~3.5 г.",
            "stack": "React, TypeScript, Redux, REST API, Jest, HTML5, CSS3",
            "edu": "КНУ, Информатика, 2020",
            "verdict": "ЧАСТИЧНО",
            "vc": "verdict-orange",
            "criteria": [
                ["ok", "React 18, TypeScript — есть (3.5 года коммерческой разработки)"],
                ["ok", "REST API — есть (интеграции с backend-сервисами)"],
                ["partial", "Redux Toolkit — использовал Vuex, переход в процессе"],
                ["no", "Next.js — не указан в резюме"],
                ["ok", "Jest, React Testing Library — есть опыт написания тестов"],
                ["partial", "Tailwind — использовал SCSS, с Tailwind не работал"]
            ],
            "summary": "Фронтенд-разработчик с опытом React 3.5 года. Работал с Redux, TypeScript, REST API. Есть опыт написания тестов. Не указан Next.js, ограниченный опыт с Tailwind. Готов изучать новые технологии.",
            "questions": [
                "Redux Toolkit — какой опыт работы с RTK Query?",
                "Next.js — готовы ли изучать SSR/SSG?",
                "React Testing Library — какие паттерны тестирования используете?"
            ],
            "status": "new",
            "createdAt": "2026-04-10T10:00:00Z"
        });
    });

    it('переходит со списка кандидатов на страницу деталей', async () => {
        const user = userEvent.setup();

        renderWithProviders(<AppRoutes/>, {
            preloadedState: {
                candidates: {
                    items: [],
                    loading: false,
                    currentCandidate: null,
                    isUpdatingStatus: false,
                    error: null,
                },
                filters: {
                    search: '',
                    verdict: 'all',
                    page: 1,
                    itemsPerPage: 10,
                },
            },
        });

        const candidate = await screen.findByText('Иванов Иван Иванович');

        await user.click(candidate);

        expect(await screen.findByText(/Назад к списку/i)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: /Иванов Иван Иванович/i})).toBeInTheDocument();
    });
});