import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-secondary py-8 text-center text-gray-400">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <p>&copy; {new Date().getFullYear()} Abhishek. All rights reserved.</p>
                <div className="flex gap-6 text-xl">
                    <a href="https://github.com/Abhishek37k" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                        <FaGithub />
                    </a>
                    <a href="https://www.linkedin.com/in/abhishek6k/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                        <FaLinkedin />
                    </a>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
