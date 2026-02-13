import React from 'react';
import { motion } from 'framer-motion';

const experiences = [

    {
        role: 'Frontend Developer',
        company: 'infosec Ventures',
        period: '2024 - Present',
        description: 'Developed responsive websites for high-profile clients. Collaborated with designers to ensure pixel-perfect implementation.',
    },
    {
        role: 'Web Developer',
        company: 'Wipro',
        period: '2022 - 2024',
        description: 'Assisted in developing client-side logic and UI components. Learned best practices in React and state management.',
    },
];

const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-primary">
            <div className="max-w-7xl mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl md:text-4xl font-bold mb-12 text-center"
                >
                    Work <span className="text-accent">Experience</span>
                </motion.h2>

                <div className="relative max-w-3xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-1/2 md:-ml-0.5 w-0.5 h-full bg-gray-700"></div>

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative mb-12 flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Dot */}
                            <div className="absolute left-[-5px] md:left-1/2 md:-ml-3 w-6 h-6 rounded-full bg-accent border-4 border-primary z-10"></div>

                            {/* Content */}
                            <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 text-right'}`}>
                                <div className="glass p-6 rounded-lg relative hover:border-accent/50 transition-colors">
                                    <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                                    <p className="text-accent text-sm mb-2">{exp.company}</p>
                                    <p className="text-gray-500 text-xs mb-4 font-mono">{exp.period}</p>
                                    <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>

                                    {/* Triangle Arrow */}
                                    <div className={`hidden md:block absolute top-[50%] -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent ${index % 2 === 0
                                        ? 'left-[-8px] border-r-8 border-r-white/10'
                                        : 'right-[-8px] border-l-8 border-l-white/10'
                                        }`}></div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
