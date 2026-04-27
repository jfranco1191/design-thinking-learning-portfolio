import EvidenceGallery from "./components/EvidenceGallery";
import PhaseCard from "./components/PhaseCard";
import SectionCard from "./components/SectionCard";
import { navigation, project } from "./content";

function Chip({ children, tone = "sky" }) {
  const tones = {
    sky: "border-sky-200 bg-sky-50 text-sky-800",
    sand: "border-amber-200 bg-amber-50 text-amber-800",
    mint: "border-emerald-200 bg-emerald-50 text-emerald-800",
  };

  return (
    <span
      className={`rounded-full border px-4 py-2 text-sm font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

function ParagraphGroup({ items }) {
  return (
    <div className="space-y-4 text-base leading-8 text-slate-700 md:text-lg">
      {items.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  );
}

function BulletGroup({ items, columns = false }) {
  return (
    <ul
      className={`grid gap-3 text-base leading-7 text-slate-700 ${columns ? "md:grid-cols-2" : ""}`}
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 rounded-[1.25rem] border border-slate-200 bg-slate-50/80 px-4 py-4"
        >
          <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-sky-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ReferenceList({ items }) {
  return (
    <ol className="grid gap-3">
      {items.map((item) => (
        <li
          key={item.text}
          className="rounded-[1.25rem] border border-slate-200 bg-slate-50/80 px-4 py-4"
        >
          <p className="text-base leading-7 text-slate-700">{item.text}</p>
          {item.url ? (
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex text-sm font-semibold text-sky-800 transition hover:text-sky-600"
            >
              Consultar fuente
            </a>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(188,230,248,0.55),transparent_30%),radial-gradient(circle_at_top_right,rgba(216,242,230,0.55),transparent_25%),linear-gradient(180deg,#f4f8fb_0%,#eef6f5_48%,#f6f4ee_100%)] text-slate-900">
      <div className="absolute inset-x-0 top-0 -z-0 h-[520px] bg-[linear-gradient(135deg,rgba(145,201,223,0.22),rgba(232,243,236,0.1))]" />

      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-700">
              Portafolio académico
            </p>
            <h1 className="font-serif-display text-lg text-slate-900 md:text-xl">
              Comprensión lectora crítica + TIC
            </h1>
          </div>
          <nav className="hidden max-w-4xl flex-1 justify-end lg:flex">
            <div className="flex flex-wrap justify-end gap-2">
              {navigation.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-sky-50 hover:text-sky-800"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
        <div className="scrollbar-hidden overflow-x-auto border-t border-slate-200/70 lg:hidden">
          <div className="mx-auto flex max-w-7xl gap-2 px-4 py-3 sm:px-6">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <section className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
          <div className="overflow-hidden rounded-[2.5rem] border border-white/60 bg-[linear-gradient(145deg,rgba(8,47,73,0.95),rgba(15,118,110,0.86))] p-7 text-white shadow-[0_28px_90px_rgba(8,47,73,0.25)] md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
              <div className="space-y-6">
                <div className="flex flex-wrap gap-3">
                  <Chip tone="mint">{project.course}</Chip>
                  <Chip tone="sand">{project.year}</Chip>
                </div>

                <div className="space-y-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-100">
                    Portafolio digital responsive
                  </p>
                  <h2 className="font-serif-display text-4xl leading-tight md:text-5xl">
                    {project.title}
                  </h2>
                  <p className="max-w-3xl text-lg leading-8 text-slate-100/92">
                    Propuesta académica centrada en el fortalecimiento de la comprensión lectora crítica en básica primaria, articulando Design Thinking, TIC y metodologías activas.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 text-sm text-slate-100/90">
                  <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2">
                    {project.authors.join(" · ")}
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2">
                    {project.place}
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-[1.8rem] border border-white/15 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-cyan-100">
                    Institución
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-50/90">
                    {project.institution}
                  </p>
                </div>
                <div className="rounded-[1.8rem] border border-white/15 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-cyan-100">
                    Asesoría
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-50/90">
                    {project.advisor}
                  </p>
                </div>
                <div className="rounded-[1.8rem] border border-white/15 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-cyan-100">
                    Alcance
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-50/90">
                    Diseño de propuesta, validación inicial y articulación pedagógica con recursos digitales.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="grid gap-5 sm:grid-cols-2 xl:grid-cols-1">
            <div className="rounded-[2rem] border border-white/60 bg-white/88 p-6 shadow-[0_18px_80px_rgba(33,65,89,0.12)] backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
                Identidad visual
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
                  <img
                    src="/branding/especializacion-didactica-tic.jpeg"
                    alt="Especialización en Didáctica y TIC"
                    className="h-20 w-full object-contain"
                  />
                </div>
                <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
                  <img
                    src="/branding/universidad-cartagena.png"
                    alt="Universidad de Cartagena"
                    className="h-20 w-full object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/60 bg-white/88 p-6 shadow-[0_18px_80px_rgba(33,65,89,0.12)] backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
                Datos clave
              </p>
              <div className="mt-5 grid gap-4">
                <div className="rounded-[1.4rem] border border-emerald-100 bg-emerald-50/80 p-4">
                  <p className="text-3xl font-serif-display text-slate-900">25</p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">
                    estudiantes proyectados en la muestra del grado 5°.
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-sky-100 bg-sky-50/80 p-4">
                  <p className="text-3xl font-serif-display text-slate-900">11</p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">
                    respuestas obtenidas en la encuesta diagnóstica.
                  </p>
                </div>
                <div className="rounded-[1.4rem] border border-amber-100 bg-amber-50/80 p-4">
                  <p className="text-lg font-semibold text-slate-900">
                    Enfoque mixto + investigación-acción
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">
                    Base metodológica del trabajo según el documento fuente.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <SectionCard id="presentacion" eyebrow="1. Presentación" title="Presentación del proyecto">
          <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <ParagraphGroup items={project.summary} />
            <div className="space-y-4">
              <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50/85 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-600">
                  Síntesis ejecutiva
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Chip>Comprensión lectora crítica</Chip>
                  <Chip tone="mint">Design Thinking</Chip>
                  <Chip tone="sand">TIC en educación</Chip>
                </div>
              </div>
              <BulletGroup items={project.presentationHighlights} />
            </div>
          </div>
        </SectionCard>

        <SectionCard id="desafio" eyebrow="2. Contexto" title={project.challenge.title}>
          <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <ParagraphGroup items={project.challenge.description} />
            <div className="rounded-[1.75rem] border border-sky-100 bg-[linear-gradient(180deg,rgba(240,249,255,0.95),rgba(254,255,255,0.98))] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
                Pregunta de investigación
              </p>
              <p className="mt-4 font-serif-display text-2xl leading-relaxed text-slate-900">
                {project.challenge.question}
              </p>
            </div>
          </div>
        </SectionCard>

        {project.phases.map((phase, index) => (
          <SectionCard
            key={phase.id}
            id={phase.id}
            eyebrow={`${index + 3}. Design Thinking`}
            title={phase.title}
          >
            <PhaseCard phase={phase} />
          </SectionCard>
        ))}

        <SectionCard
          id="integracion"
          eyebrow="8. Integración"
          title="Integración tecnológica y pedagógica"
        >
          <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50/85 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
                  Fundamentos de la propuesta
                </p>
                <div className="mt-4">
                  <BulletGroup items={project.integration.foundations} />
                </div>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-600">
                    Recursos humanos
                  </p>
                  <div className="mt-4">
                    <BulletGroup items={project.integration.humanResources} />
                  </div>
                </div>
                <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-600">
                    Infraestructura
                  </p>
                  <div className="mt-4">
                    <BulletGroup items={project.integration.infrastructure} />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
                  Actividades de aprendizaje mediadas por TIC
                </p>
                <div className="mt-5 grid gap-4">
                  {project.activities.map((activity) => (
                    <article
                      key={activity.title}
                      className="rounded-[1.4rem] border border-slate-200 bg-slate-50/80 p-5"
                    >
                      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                        <div>
                          <h3 className="font-serif-display text-2xl text-slate-900">
                            {activity.title}
                          </h3>
                          <p className="mt-2 text-base leading-7 text-slate-700">
                            {activity.description}
                          </p>
                        </div>
                        <Chip tone="sand">{activity.duration}</Chip>
                      </div>
                      <p className="mt-4 text-sm leading-6 text-slate-600">
                        {activity.roles}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {activity.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-600">
                  Herramientas digitales destacadas
                </p>
                <div className="mt-5 grid gap-3">
                  {project.integration.tools.map(([name, purpose]) => (
                    <div
                      key={name}
                      className="grid gap-2 rounded-[1.25rem] border border-slate-200 bg-slate-50/80 px-4 py-4 md:grid-cols-[0.42fr_0.58fr]"
                    >
                      <p className="font-semibold text-slate-900">{name}</p>
                      <p className="text-sm leading-6 text-slate-700">{purpose}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard id="evidencias" eyebrow="9. Evidencias" title="Evidencias y resultados documentados">
          <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
            <div className="space-y-6">
              <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50/85 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
                  Encuesta diagnóstica
                </p>
                <div className="mt-4">
                  <BulletGroup items={project.evidence.findings} />
                </div>
                <a
                  href={project.evidence.surveyLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex rounded-full border border-sky-200 bg-white px-5 py-3 text-sm font-semibold text-sky-800 transition hover:bg-sky-50"
                >
                  Ver enlace del formulario
                </a>
              </div>

              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
                  Validación inicial
                </p>
                <div className="mt-4">
                  <BulletGroup items={project.evidence.pilot} />
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(180deg,rgba(254,252,232,0.95),rgba(255,255,255,0.95))] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-700">
                  Cronograma propuesto
                </p>
                <div className="mt-4">
                  <BulletGroup items={project.timeline} columns />
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-600">
                  Anexos visuales integrados desde el documento base
                </p>
                <p className="mt-3 text-base leading-7 text-slate-700">
                  El archivo académico incluye capturas de los resultados de la encuesta diagnóstica. Se integran aquí como evidencia visual del proceso.
                </p>
                <div className="mt-6">
                  <EvidenceGallery items={project.evidence.gallery} />
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard id="video-pitch" eyebrow="10. Video Pitch" title="Video Pitch">
          <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-950 shadow-[0_18px_80px_rgba(15,23,42,0.16)]">
            <video
              controls
              preload="metadata"
              className="aspect-video w-full bg-slate-950"
            >
              <source src={project.videoPitch.localSrc} type="video/mp4" />
              Tu navegador no soporta la reproducción directa de video.
            </video>
          </div>
        </SectionCard>

        <SectionCard id="uso-etico" eyebrow="11. IA y autoría" title="Uso ético de la inteligencia artificial">
          <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <ParagraphGroup items={project.ethicalAi} />
            <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50/85 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-600">
                Declaración visible en el documento
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                La inteligencia artificial se utilizó como apoyo para organización, coherencia y estructura, sin reemplazar el pensamiento crítico ni la elaboración propia del trabajo.
              </p>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          id="conclusiones"
          eyebrow="12. Cierre"
          title="Conclusiones y alcance de la validación"
        >
          <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <ParagraphGroup items={project.conclusion.summary} />
            <div className="space-y-5">
              <div className="rounded-[1.75rem] border border-emerald-100 bg-emerald-50/85 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-800">
                  Validación inicial
                </p>
                <p className="mt-4 text-lg leading-8 text-slate-700">
                  {project.conclusion.validation}
                </p>
              </div>
              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-600">
                  Cierre del trabajo
                </p>
                <div className="mt-4">
                  <BulletGroup items={project.conclusion.takeaways} />
                </div>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard id="referencias" eyebrow="13. Referencias" title="Referencias">
          <div className="grid gap-6 xl:grid-cols-[0.45fr_1.55fr]">
            <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50/85 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-600">
                Sección completada
              </p>
              <p className="mt-4 text-base leading-7 text-slate-700">
                {project.references.intro}
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-600">
                Listado bibliográfico
              </p>
              <div className="mt-4">
                <ReferenceList items={project.references.entries} />
              </div>
            </div>
          </div>
        </SectionCard>
      </main>
    </div>
  );
}
