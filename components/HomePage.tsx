
import React, { useState } from 'react';
import { Project } from '../types';
import ProjectCard from './ProjectCard';
import SearchBar from './SearchBar';

interface HomePageProps {
    projects: Project[];
    onProjectClick: (project: Project) => void;
}

const HomePage: React.FC<HomePageProps> = ({ projects, onProjectClick }) => {
    const [filteredProjects, setFilteredProjects] = useState(projects);
    const featuredProjects = projects.filter(p => p.isFeatured);

    return (
        <div className="space-y-12 animate-fade-in">
            <section className="text-center bg-gradient-to-br from-gray-900 to-gray-800 p-10 md:p-20 rounded-xl shadow-2xl animate-slide-up">
                <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                    Discover Your Next <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-accent">
                        Code Project
                    </span>
                </h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
                    Buy and sell high-quality code projects, from web applications to AI models. Accelerate your development and monetize your skills.
                </p>
                <div className="mt-8">
                     <SearchBar projects={projects} onFilter={setFilteredProjects} />
                </div>
            </section>
            
            {featuredProjects.length > 0 && (
                <section>
                    <h3 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-200">Featured Projects</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredProjects.map(project => (
                             <ProjectCard key={project.id} project={project} onClick={() => onProjectClick(project)}/>
                        ))}
                    </div>
                </section>
            )}

            <section>
                <h3 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-200">All Projects</h3>
                {filteredProjects.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredProjects.map(project => (
                             <ProjectCard key={project.id} project={project} onClick={() => onProjectClick(project)}/>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 px-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2z" />
                        </svg>
                        <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No projects found</h3>
                        <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filters.</p>
                    </div>
                )}
            </section>
        </div>
    );
}

export default HomePage;
