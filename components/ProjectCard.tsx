
import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
    project: Project;
    onClick: () => void;
}

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
    <svg className={`w-4 h-4 ${filled ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);


const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
    return (
        <div 
            onClick={onClick}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer group animate-slide-up"
        >
            <div className="relative">
                <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover" />
                <div className="absolute top-0 right-0 bg-gradient-to-r from-brand-primary to-brand-secondary text-white px-3 py-1 m-2 rounded-full text-sm font-bold">
                    ${project.price}
                </div>
            </div>
            <div className="p-5">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{project.category}</p>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white truncate group-hover:text-brand-primary transition-colors">{project.title}</h4>
                <div className="flex items-center mt-2">
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                            <StarIcon key={i} filled={i < Math.round(project.rating)} />
                        ))}
                    </div>
                    <span className="text-gray-600 dark:text-gray-400 text-sm ml-2">({project.sales} sales)</span>
                </div>
                 <div className="mt-4 flex flex-wrap gap-2">
                    {project.techStack.slice(0, 4).map(tech => (
                        <span key={tech} className="px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md text-xs font-medium">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
