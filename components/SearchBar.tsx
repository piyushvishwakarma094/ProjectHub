
import React, { useState, useEffect } from 'react';
import { Project } from '../types';

interface SearchBarProps {
  projects: Project[];
  onFilter: (filteredProjects: Project[]) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ projects, onFilter }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1000);

  const categories = ['All', 'Web', 'AI/ML', 'App', 'IoT'];

  useEffect(() => {
    const applyFilters = () => {
      let filtered = projects;

      if (searchTerm) {
        filtered = filtered.filter(p =>
          p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.techStack.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
        );
      }

      if (category !== 'All') {
        filtered = filtered.filter(p => p.category === category);
      }
      
      filtered = filtered.filter(p => p.price <= maxPrice);

      onFilter(filtered);
    };

    const debounce = setTimeout(applyFilters, 300);
    return () => clearTimeout(debounce);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, category, maxPrice, projects]);

  return (
    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg shadow-md w-full max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Search</label>
                <input
                    type="text"
                    placeholder="e.g. 'React' or 'Chat App'"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Category</label>
                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary"
                >
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Max Price: ${maxPrice}</label>
                <input
                    type="range"
                    min="0"
                    max="1000"
                    step="10"
                    value={maxPrice}
                    onChange={e => setMaxPrice(Number(e.target.value))}
                    className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                />
            </div>
        </div>
    </div>
  );
};

export default SearchBar;
