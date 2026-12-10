import BlueprintHeading from '../components/BlueprintHeading';
import ProjectArt from '../components/ProjectArt';
import { portfolioData } from '../data';

function ProjectTile({ project }) {
  return (
    <article className="blueprint-card project-tile">
      <ProjectArt kind={project.art} />
      <div className="project-tile__body text-slate-700">
        <p className="edge-label">{project.kind}</p>
        <h3 className="text-2xl font-bold text-slate-900 mt-2">{project.title}</h3>
        <p className="mt-3 leading-relaxed">{project.description}</p>
        {project.tags && <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => <li key={tag} className="blueprint-chip px-2 py-1 text-sm">{tag}</li>)}
        </ul>}
        {project.notes && <details className="mt-5 border-t border-slate-200 pt-4">
          <summary className="cursor-pointer font-semibold text-slate-900">How I built it</summary>
          <p className="mt-3 leading-relaxed">{project.notes}</p>
        </details>}
        <div className="mt-auto flex flex-wrap gap-4 pt-5 font-semibold text-sky-800">
          {project.liveUrl && <a className="underline underline-offset-4" href={project.liveUrl}>Live demo<span className="sr-only">: {project.title}</span></a>}
          <a className="underline underline-offset-4" href={project.githubUrl}>View code<span className="sr-only">: {project.title}</span></a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = portfolioData.projects.filter(project => !project.archive);
  const archive = portfolioData.projects.filter(project => project.archive);

  return (
    <section id="projects" className="blueprint-section">
      <div className="blueprint-shell">
        <BlueprintHeading label="SELECTED WORK">Projects</BlueprintHeading>
        <div className="project-grid">
          {featured.map(project => <ProjectTile key={project.title} project={project} />)}
        </div>
        <section className="project-archive" aria-labelledby="archive-title">
          <h3 id="archive-title" className="text-center text-2xl font-bold tracking-tight">Earlier builds</h3>
          <div className="project-grid project-grid--archive">
            {archive.map(project => <ProjectTile key={project.title} project={project} />)}
          </div>
        </section>
      </div>
    </section>
  );
}
