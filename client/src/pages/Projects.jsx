import React from 'react';
import projects from '../data/project';

function Projects() {
    return (
        <section className="projects">
            <h2> Projects </h2>
            {projects.map((p, i) => (
                <div key={i} className="project-card">
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                </div>
            ))}
        </section>
    );
}

export default Projects;