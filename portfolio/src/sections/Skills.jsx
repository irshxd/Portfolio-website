import BlueprintHeading from '../components/BlueprintHeading';
import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import AnimatedSection from '../components/AnimatedSection';

// Reusable animation variant
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const Skills = () => {
    return (
        <AnimatedSection id="skills">
            <div className="">
                <BlueprintHeading label="TOOLKIT">Technical skills</BlueprintHeading>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Object.entries(portfolioData.skills).map(([category, { icon: Icon, items }]) => (
                        <motion.div 
                            key={category} 
                            variants={fadeInUp}
                            className="blueprint-card p-6"
                        >
                            <div className="flex items-center mb-4">
                                <Icon className="text-sky-500 mr-4" size={28} />
                                <h3 className="text-xl font-bold text-gray-800">{category}</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {items.map(skill => (
                                    <div key={skill} className="blueprint-chip text-sm font-medium px-3 py-1">
                                        {skill}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </AnimatedSection>
    );
};

export default Skills;

