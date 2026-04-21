# HR Dashboard — Candidate Management System

![React](https://img.shields.io/badge/React-19.2-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue?logo=typescript)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.11-purple?logo=redux)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.2-06B6D4?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite)
![Test Coverage](https://img.shields.io/badge/Coverage-80%25+-success?logo=vitest)

> Современный дашборд для HR-специалистов с возможностью просмотра, фильтрации и управления кандидатами. Тестовое задание для позиции React Strong Middle.

---

## 📋 Содержание

- [О проекте](#-о-проекте)
- [Быстрый старт](#-быстрый-старт)
- [Функциональность](#-функциональность)
- [Технологический стек](#-технологический-стек)
- [Структура проекта](#-структура-проекта)
- [Принятые решения](#-принятые-решения)
- [Тестирование](#-тестирование)
- [Оптимизация производительности](#-оптимизация-производительности)
- [Что реализовано](#-что-реализовано)
- [Что не успел сделать](#-что-не-успел-сделать)
- [Скриншоты](#-скриншоты)

---

## 🎯 О проекте

**HR Dashboard** — это веб-приложение для управления процессом подбора кандидатов. Система позволяет HR-специалистам эффективно работать с резюме, анализировать соответствие кандидатов требованиям вакансии и отслеживать статус обработки каждого кандидата.

### Ключевые возможности

- 📊 **Список кандидатов** — карточный вид с ключевой информацией
- 🔍 **Умный поиск** — поиск по ФИО с debounce 300ms
- 🎯 **Фильтрация** — по вердикту (Подходит / Частично / Не подходит)
- 📄 **Пагинация** — 10 кандидатов на страницу
- 👤 **Детальная карточка** — полная информация с критериями оценки
- 🔄 **Управление статусами** — с оптимистичными обновлениями
- ⚡ **Виртуализация** — для работы с большими списками (120+ кандидатов)
- 🎨 **Адаптивный дизайн** — работает на всех устройствах
- ♿ **Доступность** — семантическая разметка, ARIA-атрибуты

---

## 🚀 Быстрый старт

### Предварительные требования

- Node.js >= 18.x
- npm >= 9.x

### Установка

```bash
# 1. Клонировать репозиторий
git clone <repository-url>
cd hr-dashboard

# 2. Установить зависимости
npm install

# 3. Запустить тесты
npm run test
для более детальной информации:
npm run test:coverage

# 4. Запустить dev-сервер
npm run dev
```

Приложение откроется на **http://localhost:3000**

### Доступные команды

```bash
npm run dev                # Запуск dev-сервера с HMR
npm run build              # Production сборка
npm run preview            # Предпросмотр production сборки
npm run lint               # Проверка кода ESLint
npm run test               # Запуск тестов в watch mode
npm run test:ui            # UI для просмотра тестов (Vitest UI)
npm run test:coverage      # Запуск тестов c детальной информацией
```

---

## ✨ Функциональность

### 1. Главная страница — Список кандидатов

**Путь:** `/`

**Возможности:**
- ✅ Отображение кандидатов в виде карточек
- ✅ Фильтрация по вердикту (Все / Подходит / Частично / Не подходит)
- ✅ Поиск по ФИО с debounce 300ms
- ✅ Пагинация (10 кандидатов на страницу)
- ✅ Сохранение фильтров в URL (query params)
- ✅ Адаптивная верстка (mobile + desktop)
- ✅ Обработка пустого результата
- ✅ Loading states

**Отображаемая информация:**
- ФИО кандидата
- Город
- Общий опыт работы
- Вердикт (с цветовой индикацией)
- Основной стек технологий
- Текущий статус обработки

### 2. Детальная страница кандидата

**Путь:** `/candidate/:id`

**Возможности:**
- ✅ Полная информация о кандидате
- ✅ Контакты (email, телефон, Telegram)
- ✅ История опыта работы (таблица)
- ✅ Образование
- ✅ Полный стек технологий
- ✅ Критерии оценки (с цветовой индикацией: ok/partial/no)
- ✅ Вопросы для собеседования
- ✅ Summary блок
- ✅ Управление статусом кандидата
- ✅ Кнопка "Назад" (с сохранением фильтров)
- ✅ Обработка 404 (кандидат не найден)

### 3. Управление статусами

**Статусы:**
- 🆕 **Новый** — только добавлен в систему
- 🔍 **На рассмотрении** — резюме изучается
- ✉️ **Приглашён** — отправлено приглашение на собеседование
- ❌ **Отклонён** — не прошёл отбор

**Особенности реализации:**
- ✅ Оптимистичное обновление UI (мгновенная реакция)
- ✅ Rollback при ошибке API
- ✅ Loading state во время запроса
- ✅ Toast уведомления (успех/ошибка)
- ✅ Отображение статуса в списке кандидатов

### 4. Виртуализированная страница

**Путь:** `/`
Виртуализация включается по кнопке в шапке:
Запрос идет к длинному списку
Ререндер страницы (скрывается пагинация)

**Возможности:**
- ✅ Работа с 120 кандидатами без тормозов
- ✅ Виртуализация через react-virtuoso
- ✅ Те же фильтры и поиск
- ✅ 60 FPS даже на слабых устройствах
- ✅ Мемоизация компонентов

---

## 🛠 Технологический стек

### Core

| Технология | Версия | Назначение |
|------------|--------|------------|
| **React** | 19.2 | Библиотека для построения UI |
| **TypeScript** | 6.0 | Статическая типизация |
| **Vite** | 8.0 | Сборщик и dev-сервер с HMR |

### State Management

| Технология | Назначение |
|------------|------------|
| **Redux Toolkit** | Управление состоянием приложения |
| **Reselect** | Мемоизированные селекторы |
| **Redux Thunks** | Асинхронные операции |

### Routing

| Технология | Назначение |
|------------|------------|
| **React Router** | Клиентская маршрутизация |
| **URL State Sync** | Синхронизация фильтров с URL |

### Styling

| Технология | Назначение |
|------------|------------|
| **Tailwind CSS** | Utility-first CSS фреймворк |
| **tailwind-merge** | Безопасное слияние классов |
| **clsx** | Условные классы |
| **lucide-react** | Иконки |

### Performance

| Технология | Назначение |
|------------|------------|
| **react-virtuoso** | Виртуализация больших списков |
| **React.memo** | Предотвращение лишних ререндеров |
| **useMemo/useCallback** | Мемоизация вычислений |

### Testing

| Технология | Назначение |
|------------|------------|
| **Vitest** | Тестовый раннер |
| **React Testing Library** | Тестирование компонентов |
| **jsdom** | DOM окружение для тестов |
| **@vitest/ui** | UI для просмотра тестов |
| **@vitest/coverage-v8** | Coverage reporting |

### Quality

| Технология | Назначение |
|------------|------------|
| **ESLint** | Линтинг кода |
| **TypeScript strict mode** | Строгая проверка типов |
| **Sonner** | Toast уведомления |

---

## 📂 Структура проекта

```
hr-dashboard/
├── __tests__/                   # Тесты
│   └── ...
│
├── public/                      # Статические файлы
│   └── mock/
│       ├── candidates.json      # 25 кандидатов (основной мок)
│       └── candidates-large.json # 120 кандидатов (для виртуализации)
│
├── src/
│   ├── components/              # React компоненты
│   │   ├── CandidateCard/       # Карточка кандидата
│   │   │   └── CandidateCard.tsx
│   │   ├── CandidateDetail/     # Детальная информация
│   │   │   ├── CriteriaSection.tsx
│   │   │   ├── DetailHeader.tsx
│   │   │   ├── DetailSidebar.tsx
│   │   │   └── ExperienceTimeline.tsx
│   │   ├── CandidateList/       # Список карточек
│   │   │   ├── CandidateList.tsx
│   │   │   └── VirtualCandidateList.tsx
│   │   ├── FilterPanel/         # Панель фильтрации
│   │   │   └── FilterPanel.tsx
│   │   └── UI/                  # UI компоненты
│   │       ├── CandidatesCounter.tsx
│   │       ├── Pagination.tsx
│   │       └── StatusSelect.tsx
│   │
│   ├── constants/               # Константы приложения
│   │   ├── routes.ts            # Пути маршрутов
│   │   └── statuses.ts          # Статусы кандидатов
│   │
│   ├── hooks/                   # Custom hooks
│   │   ├── useDebounce.ts       # Debounce hook
│   │   └── useFilterSync.ts     # Синхронизация фильтров с URL
│   │
│   ├── pages/                   # Страницы приложения
│   │   ├── CandidatesPage.tsx   # Главная страница
│   │   ├── CandidateDetailPage.tsx # Детальная карточка
│   │   └── NotFoundPage.tsx     # 404 страница
│   │
│   ├── services/                # API и бизнес-логика
│   │   ├── api.ts               # Mock API
│   │   └── mockData.ts          # Загрузка моков
│   │
│   ├── store/                   # Redux state
│   │   ├── candidates/          # Слайс кандидатов
│   │   │   ├── candidatesSlice.ts
│   │   │   ├── candidatesThunks.ts
│   │   │   └── candidatesSelectors.ts
│   │   ├── filters/             # Слайс фильтров
│   │   │   ├── filtersSlice.ts
│   │   │   └── filtersSelectors.ts
│   │   ├── hooks.ts             # Typed hooks
│   │   └── index.ts             # Store configuration
│   │
│   ├── styles/                  # Глобальные стили
│   │   └── index.css
│   │
│   ├── tests/                   # Тесты (настройка)
│   │   ├── setup.ts             # Setup для тестов
│   │   └── test-utils.tsx       # Утилиты с провайдерами
│   │
│   ├── types/                   # TypeScript типы
│   │   └── candidate.ts         # Типы кандидатов
│   │
│   ├── utils/                   # Утилиты
│   │   ├── cn.ts                # Слияние Tailwind классов
│   │   └── mappers.ts           # Мапперы данных
│   │
│   ├── App.tsx                  # Корневой компонент
│   ├── main.tsx                 # Entry point
│   ├── routes.tsx               # Конфигурация роутов
│   └── vite-env.d.ts            # Vite types
│
├── .gitignore
├── eslint.config.js             # ESLint конфигурация
├── index.html                   # HTML template
├── package.json
├── postcss.config.js            # PostCSS config
├── README.md                    # Эта документация
├── tailwind.config.js           # Tailwind конфигурация
├── tsconfig.json                # TypeScript config
├── tsconfig.node.json           # TypeScript Node config
└── vite.config.ts               # Vite + Vitest config
```

---

## 💡 Принятые решения

### 1. State Management — Redux Toolkit

**Почему Redux Toolkit, а не Zustand?**

Выбор пал на Redux Toolkit по следующим причинам:

✅ **Нормализованное состояние** — эффективная работа с большими списками  
✅ **DevTools** — отличная отладка (time-travel debugging)  
✅ **Reselect** — мемоизированные селекторы из коробки  
✅ **Масштабируемость** — легко добавлять новые фичи  
✅ **Проверенное решение** — best practice для enterprise приложений

**Структура state:**

```typescript
{
  candidates: {
    items: Candidate[],
    currentCandidate: Candidate | null,
    isLoading: boolean,
    isUpdatingStatus: boolean,
    error: string | null
  },
  filters: {
    search: string,
    verdict: VerdictFilter,
    sortBy: SortBy,
    page: number
  }
}
```

### 2. URL State Sync — Custom Hook

Фильтры синхронизируются с URL через кастомный хук `useFilterSync`:

```typescript
// URL: /?search=Иванов&verdict=ПОДХОДИТ&page=2

const useFilterSync = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Синхронизация Redux ↔ URL
  // ...
}
```

**Преимущества:**
- ✅ Можно поделиться ссылкой с фильтрами
- ✅ Back/Forward навигация работает корректно
- ✅ Состояние восстанавливается при перезагрузке страницы

### 3. Debounced Search — useDebounce Hook

Поиск не выполняется при каждом нажатии клавиши — только после 300ms паузы:

```typescript
const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => clearTimeout(handler); // Cleanup
  }, [value, delay]);
  
  return debouncedValue;
};
```

**Результат:** 
- Минимум запросов к API
- Нет лишних ререндеров
- Плавный UX

### 4. Оптимистичные обновления статуса

При смене статуса кандидата используется паттерн оптимистичного обновления:

```typescript
// 1. Сразу обновляем UI (оптимистично)
dispatch(updateStatusOptimistically({ id, status }));

// 2. Показываем loading state
setIsUpdating(true);

// 3. Отправляем запрос к API
const response = await CandidateService.updateStatus(id, status);

// 4. Если ошибка — откатываем
if (!response.ok) {
  dispatch(rollbackStatus({ id, prevStatus }));
  toast.error('Не удалось обновить статус');
}
```

**UX эффект:** UI мгновенно реагирует, не дожидаясь ответа сервера.

### 5. Виртуализация — react-virtuoso

Для страницы с 120 кандидатами используется `react-virtuoso`:

```typescript
<Virtuoso
  data={filteredCandidates}
  itemContent={(index, candidate) => (
    <CandidateCard candidate={candidate} />
  )}
  overscan={200}
/>
```

**Результат:**
- Рендерится только ~10 карточек вместо 120
- 60 FPS даже на слабых устройствах
- Мгновенная фильтрация без зависаний

---

## 🧪 Тестирование

### Покрытие тестами

```
Overall Coverage: 80%+
```

## ⚠️ Что не успел сделать

1. **Сортировка** — архитектура готова, но UI не реализован (низкий приоритет в ТЗ)
2. **E2E тесты** — есть unit + integration, но не Playwright/Cypress
3. **Storybook** — для документации компонентов
4. **Error Boundary** — глобальная обработка ошибок React
5. **React Query** — можно было бы использовать вместо Redux Thunks

### Компромиссы

**Вместо:**
- Сложной системы сортировки → Сфокусировался на фильтрации
- E2E тестов → Более глубокое покрытие unit/integration тестами
- Storybook → Хороший README с примерами

---

## 🙏 Благодарности

Спасибо за возможность продемонстрировать свои навыки! Готов обсудить любые аспекты реализации и ответить на вопросы.

**Время выполнения:** ~12 часов   

---

**P.S.** Весь код написан с любовью к деталям и вниманием к производительности. Готов к code review!
