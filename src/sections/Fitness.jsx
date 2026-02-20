import React from 'react';
import './Fitness.css';
import { Dumbbell, Target, Sun, TrendingUp } from 'lucide-react';

export const Fitness = () => {
    return (
        <section id="fitness" className="fitness-section">
            <div className="container">
                <h2 className="section-title">Beyond Coding</h2>
                <p className="fitness-subtitle">
                    Discipline in the gym translates to discipline in code.
                </p>

                <div className="fitness-grid">
                    <div className="fitness-card glass">
                        <Dumbbell size={40} className="fitness-icon" />
                        <h3>Strength Training</h3>
                        <p>
                            Pushing physical limits teaches me resilience and consistency—traits that are essential for solving complex algorithms.
                        </p>
                    </div>

                    <div className="fitness-card glass">
                        <Target size={40} className="fitness-icon" />
                        <h3>Mindset</h3>
                        <p>
                            Embracing discomfort and focusing on long-term goals. Every rep and every line of code counts.
                        </p>
                    </div>

                    <div className="fitness-card glass">
                        <Sun size={40} className="fitness-icon" />
                        <h3>Self-Growth</h3>
                        <p>
                            Committed to holistic development. Reading, meditating, and maintaining a balanced life for peak performance.
                        </p>
                    </div>

                    <div className="fitness-card glass">
                        <TrendingUp size={40} className="fitness-icon" />
                        <h3>Continuous Improvement</h3>
                        <p>
                            "Building Myself Every Day" isn't just a motto; it's a lifestyle. Kaizen in code, Kaizen in life.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
