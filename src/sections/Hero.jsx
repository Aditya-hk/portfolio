import React from 'react';
import { TypingAnimation } from '../components/TypingAnimation';
import { ArrowRight, Mail } from 'lucide-react';
import './Hero.css';

export const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-background">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </div>

            <div className="hero-content container">
                <h1 className="hero-title">
                    Hi, I'm <span className="gradient-text">Aditya Upadhyaya.</span>
                </h1>

                <div className="hero-subtitle">
                    <span className="static-text">I am a </span>
                    <TypingAnimation
                        texts={[
                            "Software Developer",
                            "DSA Learner",
                            "AI/ML Explorer",
                            "Problem Solver"
                        ]}
                    />
                </div>

                <p className="hero-description">
                    Information Technology Student at IIIT Bhopal. Building scalable solutions and exploring the frontiers of AI technology.
                </p>

                <div className="hero-cta">
                    <a href="#projects" className="btn btn-primary">
                        View Projects <ArrowRight size={18} />
                    </a>
                    <a href="#contact" className="btn btn-secondary glass">
                        Contact Me <Mail size={18} />
                    </a>
                </div>
            </div>
        </section>
    );
};
