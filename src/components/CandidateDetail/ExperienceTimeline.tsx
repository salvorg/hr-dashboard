export const ExperienceTimeline = ({ exp }: { exp: string[][] }) => (
    <section className="bg-white border border-slate-200 rounded-lg">
        <div className="px-6 py-4 border-b border-slate-200">
            <h3 className="text-sm font-semibold text-slate-900">
                Профессиональный опыт
            </h3>
        </div>

        <div className="px-6 py-5 space-y-6">
            {exp.map((item, idx) => (
                <div
                    key={idx}
                    className="flex gap-4 group"
                >
                    <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-slate-500 transition-colors" />
                        {idx !== exp.length - 1 && (
                            <div className="w-px flex-1 bg-slate-200 mt-1" />
                        )}
                    </div>
                    <div className="flex-1 pb-4">
                        <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                            <h4 className="text-sm font-medium text-slate-900">
                                {item[2]}
                            </h4>
                            <span className="text-xs text-slate-400">
                                {item[0]}
                            </span>
                        </div>
                        <div className="text-sm text-slate-600 mt-1">
                            {item[1]}
                        </div>
                        <div className="text-xs text-slate-400 mt-1">
                            {item[3]}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </section>
);