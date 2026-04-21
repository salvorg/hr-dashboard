import {Route, Routes} from 'react-router-dom';
import {ReactNode} from "react";
import CandidatesPage from '@/pages/CandidatesPage.tsx';
import CandidateDetailPage from '@/pages/CandidateDetailPage.tsx';
import NotFoundPage from "@/pages/NotFoundPage.tsx";
import {ROUTES} from "@/constants/routes.ts";

interface AppRouteProps {
    path: string;
    element: ReactNode;
}

const routeConfig: Record<string, AppRouteProps> = {
    main: {
        path: ROUTES.HOME,
        element: <CandidatesPage />,
    },
    candidate_detail: {
        path: ROUTES.CANDIDATE_DETAIL,
        element: <CandidateDetailPage />,
    },
    not_found: {
        path: ROUTES.NOT_FOUND,
        element: <NotFoundPage />,
    },
};

export const AppRoutes = () => {
    return (
        <Routes>
            {Object.values(routeConfig).map(({ path, element }) => (
                <Route key={path} path={path} element={element} />
            ))}
        </Routes>
    );
};