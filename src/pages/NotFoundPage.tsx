import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const REDIRECT_DELAY_SEC = 5

export default function NotFoundPage() {
    const navigate = useNavigate();
    const [delay, setDelay] = useState<number>(REDIRECT_DELAY_SEC);

    useEffect(() => {
        const timer = setInterval(() => {
            setDelay((prev) => prev - 1);
        }, 1000);

        const redirect = setTimeout(() => {
            navigate('/', { replace: true });
        }, REDIRECT_DELAY_SEC * 1000);

        return () => {
            clearInterval(timer);
            clearTimeout(redirect);
        };
    }, [navigate]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 animate-in fade-in duration-700">
            <h1 className="text-9xl font-black text-transparent bg-clip-text mb-4">
                404
            </h1>
            <p className="text-slate-500 max-w-md">
                К сожалению, запрашиваемый ресурс не существует или был перемещен.
            </p>

            <div className="flex flex-col items-center gap-4 mt-8">
                <button
                    onClick={() => navigate('/', { replace: true })}
                    className="group relative px-5 py-2 bg-slate-900 text-white rounded-xl font-medium overflow-hidden transition-all hover:ring-4 hover:ring-slate-200 active:scale-95"
                >
                    <span className="relative z-10">Вернуться на главную</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>

                <p className="text-sm text-slate-400 tabular-nums">
                    Автоматический переход через <span className="text-slate-600 font-mono font-bold">{delay}</span> с
                </p>
            </div>
        </div>
    );
}