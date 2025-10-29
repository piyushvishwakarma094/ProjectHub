
import React, { useState } from 'react';
import { generateProjectIdeas } from '../services/geminiService';
import { Project } from '../types';
import ProjectCard from './ProjectCard';

const AiRecommender: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [generatedProjects, setGeneratedProjects] = useState<Project[]>([]);
    
    const handleGenerate = async () => {
        if (!prompt.trim()) {
            setError('Please enter a description for your project idea.');
            return;
        }
        setLoading(true);
        setError(null);
        setGeneratedProjects([]);

        try {
            const ideas = await generateProjectIdeas(prompt);
            // Add mock data to the generated ideas for display purposes
            const projectsWithMockData = ideas.map((idea, index) => ({
                ...idea,
                id: Date.now() + index,
                imageUrl: `https://picsum.photos/seed/ai${Date.now() + index}/600/400`,
                sellerId: 99,
                rating: 0,
                sales: 0,
                demoLink: '#',
            }));
            setGeneratedProjects(projectsWithMockData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl animate-fade-in">
            <div className="text-center">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">AI Project Idea Generator</h2>
                <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
                    Describe your ideal project, and let our Gemini-powered AI craft some starting points for you!
                </p>
            </div>

            <div className="mt-8 space-y-4">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., 'A modern social media app for pet owners to share photos and schedule playdates...'"
                    className="w-full h-32 p-4 text-base bg-gray-100 dark:bg-gray-700 border-2 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
                    disabled={loading}
                />
                <button
                    onClick={handleGenerate}
                    disabled={loading}
                    className="w-full py-3 px-6 text-lg font-semibold text-white bg-gradient-to-r from-brand-primary to-brand-secondary rounded-lg shadow-md hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                    {loading ? (
                        <div className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generating Ideas...
                        </div>
                    ) : 'Generate Ideas'}
                </button>
            </div>
            
            {error && <p className="mt-4 text-center text-red-500">{error}</p>}
            
            {generatedProjects.length > 0 && (
                <div className="mt-12">
                     <h3 className="text-2xl font-bold text-center mb-6">Here are some ideas for you:</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {generatedProjects.map(project => (
                            <ProjectCard key={project.id} project={project} onClick={() => alert(`Showing details for AI generated project: ${project.title}`)} />
                        ))}
                     </div>
                </div>
            )}
        </div>
    );
};

export default AiRecommender;
