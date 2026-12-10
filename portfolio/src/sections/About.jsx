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

const About = () => {
    return (
        <AnimatedSection id="about">
            <div className="blueprint-panel max-w-4xl p-6 md:p-9">
                <img src={portfolioData.photoUrl} width="104" height="104" loading="lazy" alt={portfolioData.name} className="md:float-right mb-5 md:ml-8 size-26 rounded-full object-cover ring-4 ring-sky-100" />
                <BlueprintHeading label="PROFILE">About me</BlueprintHeading>
                <motion.p variants={fadeInUp} className="text-lg text-gray-600 leading-relaxed">
                    {portfolioData.bio}
                </motion.p>
            </div>
        </AnimatedSection>
    );
};

export default About;
