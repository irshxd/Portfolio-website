import BlueprintHeading from '../components/BlueprintHeading';
import { portfolioData } from '../data';
import AnimatedSection from '../components/AnimatedSection';

export default function Contact() {
  return (
    <AnimatedSection id="contact">
      <div className="blueprint-panel max-w-4xl p-6 md:p-9 blueprint-contact">
        <BlueprintHeading label="CONTACT">Get in touch</BlueprintHeading>
        <p>Have a working-student role or a project in mind? I’d like to hear about it.</p>
        <a href={`mailto:${portfolioData.contact.email}`} className="blueprint-primary">Say hello</a>
      </div>
    </AnimatedSection>
  );
}
