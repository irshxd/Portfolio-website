import BlueprintHeading from '../components/BlueprintHeading';
import ProjectArt from '../components/ProjectArt';
import { portfolioData } from '../data';
import AnimatedSection from '../components/AnimatedSection';

const { education, experience } = portfolioData;
const timeline = [
  ...experience,
  { role: education.degree, company: education.institution, period: education.period, art: 'bachelor' },
];

export default function Experience() {
  return (
    <AnimatedSection id="experience">
      <BlueprintHeading label="BACKGROUND">Career journey</BlueprintHeading>
      <div className="blueprint-panel max-w-4xl p-6 md:p-9">
        <ol className="blueprint-timeline">
          {timeline.map(entry => (
            <li className="career-entry" key={entry.role}>
              <span className="blueprint-node career-entry__node" aria-hidden="true" />
              <div>
                <p className="edge-label">{entry.period}</p>
                <h3 className="mt-1 text-xl font-bold">{entry.role}</h3>
                <p className="mt-1 text-sky-800">{entry.company}{entry.location && `, ${entry.location}`}</p>
                {entry.description && <p className="mt-2 leading-relaxed text-slate-700">{entry.description}</p>}
              </div>
              <ProjectArt kind={entry.art} />
            </li>
          ))}
        </ol>
      </div>
    </AnimatedSection>
  );
}
