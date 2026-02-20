import React from 'react';
import './About.css';
import { Code, BookOpen, Terminal, Zap } from 'lucide-react';

export const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <h2 className="section-title">About Me</h2>

                <div className="about-content">
                    <div className="about-text glass">
                        <p>
                            Hello! I'm <span className="accent-text">Aditya Upadhyaya</span>, an Information Technology undergraduate at <span className="accent-text">IIIT Bhopal</span>.
                            My journey in tech is driven by a deep curiosity for how things work and a passion for building solutions that matter.
                        </p>
                        <p>
                            I am actively learning <span className="highlight">Data Structures & Algorithms</span> to sharpen my problem-solving skills.
                            Beyond the basics, I'm exploring the fascinating worlds of <span className="highlight">AI, Machine Learning, and NLP</span>,
                            aiming to build intelligent systems that can solve real-world problems.
                        </p>
                        <p>
                            I believe in the power of <span className="highlight">continuous learning</span> and discipline. When I'm not coding,
                            I'm focusing on fitness and personal development, striving to be 1% better every day.
                        </p>
                    </div>

                    <div className="about-stats">
                        <div className="stat-card glass">
                            <Code className="stat-icon" size={32} />
                            <h3>Developer</h3>
                            <p>Passion for efficient code</p>
                        </div>
                        <div className="stat-card glass">
                            <BookOpen className="stat-icon" size={32} />
                            <h3>Learner</h3>
                            <p>Always upskilling</p>
                        </div>
                        <div className="stat-card glass">
                            <Terminal className="stat-icon" size={32} />
                            <h3>Solver</h3>
                            <p>DSA Enthusiast</p>
                        </div>
                        <div className="stat-card glass">
                            <Zap className="stat-icon" size={32} />
                            <h3>Builder</h3>
                            <p>Creating value</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
