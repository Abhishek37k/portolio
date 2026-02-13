import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
    {
        title: 'Hotel Booking',
        description: 'Built responsive hotel booking platforms (Admin & User) with React, integrating API-based authentication, booking management, and CRUD operations. Utilized React Router, hooks, and state management to create a smooth and interactive front-end experience.',
        tags: ['React', 'Redux', 'Context API', 'CRUD'],
        github: 'https://github.com/Abhishek37k',
        demo: 'https://hotelbookingwebsite-nine.vercel.app/'
    },
    {
        title: 'Mail Box Client',
        description: 'Mailbox client is an application where users can send and receive mail. Each user has their own account and users cannot access other users data. Implemented GET/POST/PUT requests to rebase in order to retrieve user-specific information for each user.',
        tags: ['React', 'Context API', 'Bootstrap'],
        github: 'https://github.com/Abhishek37k',
        demo: 'https://mail-box-client-sharpener-react-red.vercel.app/login'
    },
    {
        title: 'ProjectTask Manager',
        description: 'Integrated Firebase Firestore for real-time CRUD operations and authentication, ensuring seamless data persistence across sessions. Enhanced UI/UX with Framer Motion animations and responsive Tailwind layouts, improving visual appeal and user engagement.',
        tags: ['React', 'Redux', 'Tailwind CSS', 'Firebase', 'Redux Toolkit'],
        github: 'https://github.com/Abhishek37k',
        demo: 'https://task-flow-react-capstone.vercel.app/'
    },
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-secondary/30">
            <div className="max-w-7xl mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl md:text-4xl font-bold mb-12 text-center"
                >
                    Featured <span className="text-accent">Projects</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="glass rounded-lg overflow-hidden flex flex-col hover:shadow-2xl transition-shadow duration-300"
                        >

                            <div className="p-6 flex-1 flex flex-col">
                                <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
                                <p className="text-gray-400 mb-4 text-sm flex-1">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="text-xs bg-primary/50 px-2 py-1 rounded text-accent">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-4">
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-300 hover:text-white">
                                        <FaGithub /> Code
                                    </a>
                                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-300 hover:text-white">
                                        <FaExternalLinkAlt /> Live Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
