import { portfolioData } from '../data';
import AnimatedSection from '../components/AnimatedSection';
import BlueprintHeading from '../components/BlueprintHeading';

export default function About() {
  return (
    <AnimatedSection id="about">
      <div className="blueprint-about">
        <div className="blueprint-panel blueprint-about__copy p-6 md:p-9">
          <BlueprintHeading label="PROFILE">About me</BlueprintHeading>
          <p className="text-lg text-slate-700 leading-relaxed">{portfolioData.bio}</p>
        </div>
        <figure className="blueprint-portrait">
          <img src="/about-portrait.webp" width="720" height="960" loading="lazy"
            decoding="async" alt={portfolioData.name} />
        </figure>
      </div>
    </AnimatedSection>
  );
}
