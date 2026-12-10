import { portfolioData } from '../data';

export default function Projects() {
  return (
    <section id="projects" className="bg-white/90 border-y border-slate-200 py-16 md:py-24">
      <div className="mx-auto max-w-[1250px] px-5 md:px-10">
        <p className="edge-label">SELECTED WORK</p>
        <h2 className="text-4xl font-bold tracking-tight text-slate-900 mt-2">Projects</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {portfolioData.projects.slice(0, 3).map((project) => (
            <article key={project.title} className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6 flex flex-col text-slate-700">
              <p className="edge-label">{project.kind}</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-2">{project.title}</h3>
              <p className="mt-3 leading-relaxed">{project.description}</p>
              <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => <li key={tag} className="rounded-md bg-sky-50 px-2 py-1 text-sm text-sky-900">{tag}</li>)}
              </ul>
              <details className="mt-5 border-t border-slate-200 pt-4">
                <summary className="cursor-pointer font-semibold text-slate-900">How I built it</summary>
                <p className="mt-3 leading-relaxed">{project.notes}</p>
              </details>
              <div className="mt-auto flex flex-wrap gap-4 pt-5 font-semibold text-sky-800">
                {project.liveUrl && <a className="underline underline-offset-4" href={project.liveUrl}>Live demo<span className="sr-only">: {project.title}</span></a>}
                <a className="underline underline-offset-4" href={project.githubUrl}>View code<span className="sr-only">: {project.title}</span></a>
              </div>
            </article>
          ))}
        </div>
        <details className="mt-7 text-slate-700">
          <summary className="cursor-pointer font-semibold">Earlier projects</summary>
          <ul className="list-disc space-y-3 pl-5 mt-4">
            {portfolioData.projects.slice(3).map(project => <li key={project.title}><a className="text-sky-800 underline" href={project.githubUrl}>{project.title}</a></li>)}
          </ul>
        </details>
      </div>
    </section>
  );
}
