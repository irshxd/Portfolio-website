import { Camera, Cpu, AudioLines, Github } from 'lucide-react';
import { portfolioData } from '../data';
import './hero.css';

export default function Hero() {
  const stages = [
    { label: 'Camera', Icon: Camera, color: 'input' },
    { label: 'Local VLM', Icon: Cpu, color: 'model' },
    { label: 'Speech', Icon: AudioLines, color: 'output' },
  ];

  return (
    <section id="hero" className="edge-hero">
      <div className="edge-hero__copy">
        <p className="edge-label">APPLIED AI / SOFTWARE ENGINEERING</p>
        <h1>{portfolioData.name}</h1>
        <p className="edge-hero__intro">I build practical software, from AI-powered web apps to models that run on-device.</p>
        <p className="edge-hero__detail">M.Eng. student at TH Deggendorf, Campus Cham. Open to working-student roles in applied AI and software engineering.</p>
        <div className="edge-actions">
          <a className="edge-primary" href="#projects">See projects</a>
          <a className="edge-secondary" href={portfolioData.resumeUrl} download>Download CV</a>
          <a className="edge-social" href={portfolioData.contact.github} aria-label="GitHub"><Github size={21} /></a>
        </div>
      </div>
      <figure className="edge-figure">
        <figcaption className="edge-figure__heading">
          <span className="edge-label">MNEMOSYNE</span>
          <span className="edge-figure__sub">From camera to speech, on-device</span>
        </figcaption>
        <ol className="edge-flow">
          {stages.map(({ label, Icon, color }) => (
            <li className={'edge-stage edge-stage--' + color} key={label}>
              <span className="edge-stage__case"><Icon aria-hidden="true" size={35} strokeWidth={1.6} /></span>
              <span className="edge-stage__caption">{label}</span>
            </li>
          ))}
        </ol>
        <div className="edge-figure__foot"><span className="edge-led" aria-hidden="true" /> Apple Silicon prototype <span className="edge-figure__note">Pipeline illustration</span></div>
      </figure>
    </section>
  );
}
