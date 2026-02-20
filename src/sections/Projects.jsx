import React from 'react';
import './Projects.css';
import { Github, ExternalLink, Code } from 'lucide-react';

const ProjectCard = ({ title, description, tags, link }) => (
    <div className="project-card glass">
        <div className="project-content">
            <div className="project-header">
                <div className="folder-icon">
                    <Code size={24} />
                </div>
                <div className="project-links">
                    <a href={link} target="_blank" rel="noopener noreferrer" className="icon-link">
                        <Github size={20} />
                    </a>
                </div>
            </div>

            <h3 className="project-title">{title}</h3>
            <p className="project-description">{description}</p>

            <div className="project-tags">
                {tags.map((tag, index) => (
                    <span key={index} className="project-tag">{tag}</span>
                ))}
            </div>
        </div>
    </div>
);

export const Projects = () => {
    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <h2 className="section-title">Projects & Code</h2>

                <div className="projects-grid">
                    <ProjectCard
                        title="Algorithm Practice Repository"
                        description="A comprehensive collection of Data Structures and Algorithms problems aimed at mastering core computer science concepts."
                        tags={["C++", "DSA", "Algorithms"]}
                        link="#"
                    />

                    <ProjectCard
                        title="Competitive Programming"
                        description="Solutions to various competitive programming problems from platforms like LeetCode, CodeChef, and Codeforces."
                        tags={["C++", "Problem Solving", "Math"]}
                        link="#"
                    />

                    <ProjectCard
                        title="Future AI/ML Projects"
                        description="Upcoming projects exploring Machine Learning models, Natural Language Processing, and intelligent systems."
                        tags={["Python", "TensorFlow", "NLP"]}
                        link="#"
                    />

                    <ProjectCard
                        title="Personal Developer Experiments"
                        description="A playground for testing new technologies, web frameworks, and experimental UI/UX designs."
                        tags={["React", "JavaScript", "CSS"]}
                        link="#"
                    />
                </div>
            </div>
        </section>
    );
};
