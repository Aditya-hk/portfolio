import React from 'react';
import './Education.css';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

export const Education = () => {
    return (
        <section id="education" className="education-section">
            <div className="container">
                <h2 className="section-title">Education</h2>

                <div className="education-timeline">
                    <div className="education-card glass">
                        <div className="edu-icon">
                            <GraduationCap size={32} />
                        </div>
                        <div className="edu-content">
                            <div className="edu-header">
                                <h3>Bachelor of Technology — Information Technology</h3>
                                <span className="edu-year">
                                    <Calendar size={14} /> 2024 - Present
                                </span>
                            </div>
                            <div className="edu-institution">
                                <h4>Indian Institute of Information Technology (IIIT) Bhopal</h4>
                                <span className="edu-location">
                                    <MapPin size={14} /> Bhopal, India
                                </span>
                            </div>
                            <p className="edu-description">
                                Currently pursuing my undergraduate degree with a focus on Computer Science fundamentals,
                                Data Structures, Algorithms, and Software Engineering. Active participant in coding clubs and technical events.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
