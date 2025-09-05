import React, { useState } from 'react';
import { Shield, Search, Lock, Play, Copy, Volume2 } from 'lucide-react';
import ScriptCard from './ScriptCard';

function ScriptLibrary({ user, onRequiresPremium }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedScript, setSelectedScript] = useState(null);

  const categories = [
    { id: 'all', name: 'All Scripts' },
    { id: 'traffic', name: 'Traffic Stops' },
    { id: 'search', name: 'Search & Seizure' },
    { id: 'arrest', name: 'Arrest Situations' },
    { id: 'questioning', name: 'Police Questioning' },
  ];

  const scripts = [
    {
      id: 1,
      title: 'Basic Traffic Stop',
      category: 'traffic',
      description: 'Essential phrases for routine traffic stops',
      premium: false,
      script: `"I am exercising my right to remain silent. I do not consent to any searches of my person or property. I am not resisting arrest. I want to speak to a lawyer."`
    },
    {
      id: 2,
      title: 'Vehicle Search Request',
      category: 'search',
      description: 'How to respond to vehicle search requests',
      premium: false,
      script: `"I do not consent to a search of my vehicle. I am exercising my Fourth Amendment rights. Please state the legal basis for any search."`
    },
    {
      id: 3,
      title: 'DUI Checkpoint',
      category: 'traffic',
      description: 'Navigating DUI checkpoints',
      premium: true,
      script: `"I am exercising my right to remain silent. I will provide my license, registration, and insurance as required by law. I do not consent to any field sobriety tests."`
    },
    {
      id: 4,
      title: 'Home Search Warrant',
      category: 'search',
      description: 'When police arrive with a search warrant',
      premium: true,
      script: `"I do not consent to this search. I want to see the warrant and speak to my attorney. I will not interfere with your search, but I do not consent."`
    },
    {
      id: 5,
      title: 'Police Questioning',
      category: 'questioning',
      description: 'Responding to police questions',
      premium: false,
      script: `"I am invoking my Fifth Amendment right to remain silent. I want to speak to an attorney. I will not answer any questions without my lawyer present."`
    }
  ];

  const filteredScripts = scripts.filter(script => {
    const matchesSearch = script.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         script.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || script.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleScriptClick = (script) => {
    if (script.premium && onRequiresPremium()) {
      return;
    }
    setSelectedScript(script);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // Could add toast notification here
  };

  if (selectedScript) {
    return (
      <div className="min-h-screen pt-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setSelectedScript(null)}
            className="text-white/70 hover:text-white mb-6 flex items-center space-x-2"
          >
            <span>←</span>
            <span>Back to Scripts</span>
          </button>

          <div className="gradient-card rounded-xl p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-white">{selectedScript.title}</h1>
                <p className="text-white/70 mt-2">{selectedScript.description}</p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => copyToClipboard(selectedScript.script)}
                  className="glass-effect p-3 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <Copy className="h-5 w-5 text-white" />
                </button>
                <button className="glass-effect p-3 rounded-lg hover:bg-white/20 transition-colors">
                  <Volume2 className="h-5 w-5 text-white" />
                </button>
              </div>
            </div>

            <div className="bg-white/5 rounded-lg p-6 mb-6">
              <h3 className="text-white font-medium mb-3">Your Script:</h3>
              <p className="text-white/90 text-lg leading-relaxed">
                {selectedScript.script}
              </p>
            </div>

            <div className="space-y-4">
              <div className="glass-effect rounded-lg p-4">
                <h4 className="text-white font-medium mb-2">💡 Tips for Use:</h4>
                <ul className="text-white/80 text-sm space-y-1">
                  <li>• Speak clearly and calmly</li>
                  <li>• Repeat if necessary</li>
                  <li>• Keep your hands visible</li>
                  <li>• Do not physically resist</li>
                </ul>
              </div>

              <div className="glass-effect rounded-lg p-4">
                <h4 className="text-white font-medium mb-2">⚖️ Legal Basis:</h4>
                <p className="text-white/80 text-sm">
                  This script is based on your Fifth Amendment right against self-incrimination 
                  and Fourth Amendment protection against unreasonable searches and seizures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center">
            <Shield className="h-8 w-8 mr-3" />
            Rights Scripts
          </h1>
          <p className="text-white/70 mt-2">
            Clear, legal scripts for police interactions in various situations.
          </p>
        </div>

        {/* Search and filters */}
        <div className="gradient-card rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/50" />
              <input
                type="text"
                placeholder="Search scripts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-white/40"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-accent text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scripts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredScripts.map((script) => (
            <ScriptCard
              key={script.id}
              script={script}
              onClick={handleScriptClick}
              isPremium={script.premium}
              userHasPremium={user?.subscriptionStatus === 'pro'}
            />
          ))}
        </div>

        {filteredScripts.length === 0 && (
          <div className="text-center py-12">
            <Shield className="h-16 w-16 text-white/30 mx-auto mb-4" />
            <h3 className="text-white/70 text-lg">No scripts found</h3>
            <p className="text-white/50">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ScriptLibrary;