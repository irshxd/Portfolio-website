import BlueprintHeading from '../components/BlueprintHeading';
// src/sections/Contact.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import AnimatedSection from '../components/AnimatedSection';

// Reusable animation variant
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const Contact = () => {
    return (
        <AnimatedSection id="contact">
            <div className="blueprint-panel max-w-4xl p-6 md:p-9">
                <BlueprintHeading label="CONTACT">Get in touch</BlueprintHeading>
                <motion.p variants={fadeInUp} className="text-lg text-gray-600 mb-8">
                    Have a working-student role or a project in mind? I’d like to hear about it.
                </motion.p>
                <motion.a 
                    variants={fadeInUp}
                    href={`mailto:${portfolioData.contact.email}`}
                    className="blueprint-primary"
                >
                    Say Hello
                </motion.a>
            </div>
        </AnimatedSection>
    );
};

export default Contact;
