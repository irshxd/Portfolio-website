import BlueprintHeading from '../components/BlueprintHeading';
// src/sections/Experience.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import AnimatedSection from '../components/AnimatedSection';

// Reusable animation variant
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const Experience = () => {
    return (
        <AnimatedSection id="experience">
            <BlueprintHeading label="BACKGROUND">Career journey</BlueprintHeading>
            <div className="blueprint-panel max-w-4xl p-6 md:p-9">
                <div className="blueprint-timeline relative pl-7 md:pl-10">
                    {/* Experience Items */}
                    {portfolioData.experience.map((job, index) => (
                        <motion.div variants={fadeInUp} key={`job-${index}`} className="relative mb-12">
                            <div className="blueprint-node absolute -left-[36px] md:-left-[48px] top-1 size-4 rounded-full"></div>
                            <p className="text-sm text-gray-500 mb-1">{job.period}</p>
                            <h3 className="text-xl font-bold text-gray-800">{job.role}</h3>
                            <p className="text-lg text-sky-600 mb-2">{job.company}</p>
                            <p className="text-gray-600">{job.description}</p>
                        </motion.div>
                    ))}
                    {/* Education Item */}
                    <motion.div variants={fadeInUp} className="relative">
                        <div className="blueprint-node absolute -left-[36px] md:-left-[48px] top-1 size-4 rounded-full"></div>
                        <p className="text-sm text-gray-500 mb-1">{portfolioData.education.period}</p>
                        <h3 className="text-xl font-bold text-gray-800">{portfolioData.education.degree}</h3>
                        <p className="text-lg text-sky-600">{portfolioData.education.institution}</p>
                    </motion.div>
                </div>
            </div>
        </AnimatedSection>
    );
};

export default Experience;
