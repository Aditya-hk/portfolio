import React from 'react';
import './Contact.css';
import { Mail, Github, Linkedin, Instagram } from 'lucide-react';

export const Contact = () => {
    return (
        <>
            <section id="contact" className="contact-section">
                <div className="container">
                    <h2 className="section-title">Get In Touch</h2>

                    <div className="contact-content glass">
                        <p>
                            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                        </p>

                        <div className="social-links">
                            <a href="mailto:your.email@example.com" className="social-btn">
                                <Mail size={24} />
                                <span>Email</span>
                            </a>
                            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="social-btn">
                                <Github size={24} />
                                <span>GitHub</span>
                            </a>
                            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="social-btn">
                                <Linkedin size={24} />
                                <span>LinkedIn</span>
                            </a>
                            <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer" className="social-btn">
                                <Instagram size={24} />
                                <span>Instagram</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <div className="container">
                    <p>Built by Aditya Upadhyaya — Always Learning.</p>
                </div>
            </footer>
        </>
    );
};
