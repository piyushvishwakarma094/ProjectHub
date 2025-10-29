
import React from 'react';
import { Project } from '../types';

interface ProjectDetailsModalProps {
    project: Project;
    onClose: () => void;
    onBuyNow: () => void;
}

const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({ project, onClose, onBuyNow }) => {
    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 animate-fade-in p-4"
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 bg-white dark:bg-gray-800 p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center z-10">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{project.title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                
                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <img src={project.imageUrl} alt={project.title} className="w-full h-auto object-cover rounded-lg shadow-md" />
                            <div className="mt-4 flex flex-wrap gap-2">
                                {project.techStack.map(tech => (
                                    <span key={tech} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-semibold">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div>
                            <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                            
                            <div className="space-y-3 text-sm">
                                <p><strong className="text-gray-800 dark:text-gray-200">Category:</strong> {project.category}</p>
                                <p><strong className="text-gray-800 dark:text-gray-200">Rating:</strong> {project.rating}/5 ({project.sales} sales)</p>
                                <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">
                                    Live Demo
                                </a>
                            </div>

                            <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg text-center">
                                <p className="text-3xl font-extrabold text-gray-900 dark:text-white">${project.price}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">One-time purchase</p>
                            </div>

                            <button onClick={onBuyNow} className="mt-6 w-full text-center px-8 py-3 border border-transparent text-lg font-medium rounded-md text-white bg-gradient-to-r from-green-500 to-green-600 hover:opacity-90 transition-opacity">
                                Buy Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetailsModal;
