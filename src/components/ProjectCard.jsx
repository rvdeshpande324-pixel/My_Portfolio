import { ArrowUpRight, Code2 } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-art ${project.visual}`} aria-hidden="true">
        <span className="project-art-index">{project.number} / SELECTED WORK</span>
        <span className="project-art-title">{project.name}</span>
        <span className="project-art-orbit orbit-one" />
        <span className="project-art-orbit orbit-two" />
        <span className="project-art-cross">+</span>
      </div>
      <div className="project-card-body">
        <div className="project-card-title-row">
          <div><p className="project-type">{project.type}</p><h3>{project.name}</h3></div>
          {project.repo.includes('[REPLACE]') ? (
            <span className="icon-link is-placeholder" aria-label="Repository link needs to be added"><Code2 size={18} aria-hidden="true" /></span>
          ) : (
            <a className="icon-link" href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub repository`}><Code2 size={18} aria-hidden="true" /></a>
          )}
        </div>
        <p className="project-description">{project.description}</p>
        <ul className="tag-list" aria-label="Technologies">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
        <div className="project-links">
          {project.repo.includes('[REPLACE]') ? <span className="text-link muted">GitHub link to add <Code2 size={15} aria-hidden="true" /></span> : <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">View repository <Code2 size={15} aria-hidden="true" /></a>}
          {project.demo && <a className="text-link" href={project.demo} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={15} aria-hidden="true" /></a>}
        </div>
      </div>
    </article>
  );
}
