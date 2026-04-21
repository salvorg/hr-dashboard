import { Candidate } from '@/types/candidate';
import {
    Mail,
    Phone,
    MessageSquare,
    FileText,
    HelpCircle,
    GraduationCap,
} from 'lucide-react';

export const DetailSidebar = ({ candidate }: { candidate: Candidate }) => (
    <aside className="lg:col-span-4 space-y-4">
        <section className="bg-white border border-slate-200 rounded-lg">
            <div className="px-5 py-4 border-b border-slate-200">
                <h3 className="text-sm font-semibold text-slate-900">
                    Контакты
                </h3>
            </div>

            <div className="px-5 py-4 space-y-3 text-sm">
                {candidate.phone && (
                    <a
                        href={`tel:${candidate.phone}`}
                        className="flex items-center gap-3 text-slate-700 hover:text-slate-900 transition-colors"
                    >
                        <Phone className="w-4 h-4 text-slate-400" />
                        {candidate.phone}
                    </a>
                )}
                <a
                    href={`mailto:${candidate.email}`}
                    className="flex items-center gap-3 text-slate-700 hover:text-slate-900 transition-colors truncate"
                >
                    <Mail className="w-4 h-4 text-slate-400" />
                    {candidate.email}
                </a>
                {candidate.tg && (
                    <div className="flex items-center gap-3 text-slate-700">
                        <MessageSquare className="w-4 h-4 text-slate-400" />
                        {candidate.tg}
                    </div>
                )}
            </div>

            {candidate.file && (
                <div className="px-5 pb-4">
                    <button className="w-full flex items-center justify-center gap-2 text-sm border border-slate-200 rounded-md py-2 hover:bg-slate-50 active:scale-[0.99] transition">
                        <FileText className="w-4 h-4 text-slate-400" />
                        Открыть CV
                    </button>
                </div>
            )}
        </section>
        <section className="bg-white border border-slate-200 rounded-lg">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-slate-400" />
                <h3 className="text-sm font-semibold text-slate-900">
                    Образование
                </h3>
            </div>

            <div className="px-5 py-4 text-sm text-slate-700 leading-relaxed">
                {candidate.edu}
            </div>
        </section>
        <section className="bg-white border border-slate-200 rounded-lg">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-slate-400" />
                <h3 className="text-sm font-semibold text-slate-900">
                    Вопросы для собеседования
                </h3>
            </div>
            <div className="px-5 py-4 space-y-2">
                {candidate.questions.map((q, i) => (
                    <div
                        key={i}
                        className="text-sm text-slate-700 bg-slate-50 border border-slate-100 rounded-md px-3 py-2 hover:bg-slate-100 transition-colors"
                    >
                        {q}
                    </div>
                ))}
            </div>
        </section>
    </aside>
);