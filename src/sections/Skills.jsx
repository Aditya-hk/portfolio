import React from 'react';
import './Skills.css';
import { Code2, Cpu, Brain, Database, Globe, Terminal } from 'lucide-react';

const SkillCategory = ({ title, skills, icon: Icon }) => (
    <div className="skill-category glass">
        <div className="skill-header">
            <div className="skill-icon-wrapper">
                <Icon size={24} />
            </div>
            <h3>{title}</h3>
        </div>
        <div className="skill-list">
            {skills.map((skill, index) => (
                <div key={index} className="skill-item">
                    <span className="skill-dot"></span>
                    {skill}
                </div>
            ))}
        </div>
    </div>
);

export const Skills = () => {
    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <h2 className="section-title">Skills & Expertise</h2>

                <div className="skills-grid">
                    <SkillCategory
                        title="Programming"
                        icon={Code2}
                        skills={["C++", "Data Structures & Algorithms", "Object Oriented Programming", "Python (Basics)"]}
                    />

                    <SkillCategory
                        title="Technology"
                        icon={Cpu}
                        skills={["Problem Solving", "Web Development Basics", "Machine Learning (Learning)", "NLP Fundamentals"]}
                    />

                    <SkillCategory
                        title="Soft Skills"
                        icon={Brain}
                        skills={["Analytical Thinking", "Consistency", "Self Learning", "Adaptability"]}
                    />
                </div>
            </div>
        </section>
    );
};
