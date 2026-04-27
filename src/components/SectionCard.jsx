export default function SectionCard({
  id,
  eyebrow,
  title,
  children,
  className = "",
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/88 p-6 shadow-[0_18px_80px_rgba(33,65,89,0.12)] backdrop-blur md:p-8 ${className}`}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300 to-transparent" />
      <div className="space-y-4">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="max-w-4xl font-serif-display text-3xl leading-tight text-slate-900 md:text-4xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
