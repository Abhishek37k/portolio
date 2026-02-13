import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 bg-secondary/30">
            <div className="max-w-7xl mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl md:text-4xl font-bold mb-12 text-center"
                >
                    About <span className="text-accent">Me</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            Hello! I'm Abhishek, a passionate Front-End Developer with over 3.8 years of experience in building modern, responsive web applications. I enjoy creating beautiful interfaces that are both functional and user-friendly.
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            My journey in web development started with a curiosity for how things work on the internet, and over the years, I've honed my skills in React, JavaScript, and CSS frameworks like Tailwind.
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed">
                            When I'm not coding, you can find me exploring new technologies, contributing to open source, or enjoying a good cup of coffee.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="grid grid-cols-2 gap-6"
                    >
                        <div className="glass p-6 rounded-lg text-center hover:scale-105 transition-transform duration-300">
                            <h3 className="text-4xl font-bold text-accent mb-2">3.8+</h3>
                            <p className="text-gray-400">Years Experience</p>
                        </div>
                        <div className="glass p-6 rounded-lg text-center hover:scale-105 transition-transform duration-300">
                            <h3 className="text-4xl font-bold text-accent mb-2">20+</h3>
                            <p className="text-gray-400">Projects Completed</p>
                        </div>
                        <div className="glass p-6 rounded-lg text-center hover:scale-105 transition-transform duration-300 col-span-2 md:col-span-1 md:col-start-2">
                            <h3 className="text-4xl font-bold text-accent mb-2">10+</h3>
                            <p className="text-gray-400">Happy Clients</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
