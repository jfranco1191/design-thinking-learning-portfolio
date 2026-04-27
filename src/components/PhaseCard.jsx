function DetailList({ title, items }) {
  return (
    <div className="space-y-3 rounded-[1.5rem] border border-sky-100 bg-sky-50/80 p-5">
      <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-800">
        {title}
      </h3>
      <ul className="space-y-2 text-sm leading-7 text-slate-700 md:text-base">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PhaseCard({ phase }) {
  return (
    <div className="space-y-6 rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(244,249,252,0.98))] p-6 shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
            {phase.title}
          </p>
          <h3 className="font-serif-display text-2xl text-slate-900">
            {phase.subtitle}
          </h3>
        </div>
        <div className="inline-flex w-fit rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
          {phase.duration}
        </div>
      </div>

      <p className="text-base leading-8 text-slate-700">{phase.focus}</p>

      <div className="grid gap-4 xl:grid-cols-2">
        <DetailList title="Acciones clave" items={phase.actions} />
        <DetailList title="Hallazgos o sentido pedagógico" items={phase.findings} />
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-600">
          Herramientas y recursos
        </h4>
        <div className="flex flex-wrap gap-3">
          {phase.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
