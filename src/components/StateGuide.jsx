import React, { useState } from 'react';
import { MapPin, BookOpen, Scale, Users, AlertTriangle } from 'lucide-react';

function StateGuide({ currentState, user, onRequiresPremium }) {
  const [selectedSection, setSelectedSection] = useState('overview');

  // Mock state data - in real app would come from API
  const stateData = {
    CA: {
      name: 'California',
      overview: 'California has strong civil rights protections and specific laws regarding police interactions.',
      sections: {
        overview: {
          title: 'Overview',
          content: `California provides robust protections for citizens during police encounters. The state follows federal constitutional protections while adding additional safeguards through state law.`
        },
        traffic: {
          title: 'Traffic Stops',
          content: `In California, you must provide your driver's license, registration, and insurance upon request during a traffic stop. You are not required to answer questions beyond identifying yourself. You have the right to remain silent and request an attorney.`,
          premium: false
        },
        search: {
          title: 'Search & Seizure',
          content: `California requires clear probable cause for vehicle searches. You have the right to refuse consent to searches. Police cannot search your vehicle without a warrant, probable cause, or your consent.`,
          premium: true
        },
        arrest: {
          title: 'Arrest Procedures',
          content: `During an arrest in California, you have the right to remain silent, the right to an attorney, and the right to a phone call. Police must inform you of these rights (Miranda rights) before interrogation.`,
          premium: true
        },
        contacts: {
          title: 'Emergency Contacts',
          content: `Important contacts for California: ACLU of California: (415) 621-2493, Public Defender offices vary by county. Know your local public defender's office number.`,
          premium: false
        }
      }
    }
  };

  const currentStateData = stateData[currentState] || stateData.CA;

  const sections = [
    { id: 'overview', name: 'Overview', icon: BookOpen, premium: false },
    { id: 'traffic', name: 'Traffic Stops', icon: MapPin, premium: false },
    { id: 'search', name: 'Search & Seizure', icon: Scale, premium: true },
    { id: 'arrest', name: 'Arrest Rights', icon: AlertTriangle, premium: true },
    { id: 'contacts', name: 'Emergency Contacts', icon: Users, premium: false },
  ];

  const handleSectionClick = (section) => {
    if (section.premium && user?.subscriptionStatus !== 'pro') {
      if (onRequiresPremium()) return;
    }
    setSelectedSection(section.id);
  };

  const currentSection = currentStateData.sections[selectedSection];

  return (
    <div className="min-h-screen pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center">
            <MapPin className="h-8 w-8 mr-3" />
            {currentStateData.name} Legal Guide
          </h1>
          <p className="text-white/70 mt-2">
            State-specific laws and rights for police interactions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar navigation */}
          <div className="lg:col-span-1">
            <div className="gradient-card rounded-xl p-6">
              <h3 className="text-white font-semibold mb-4">Sections</h3>
              <nav className="space-y-2">
                {sections.map((section) => {
                  const canAccess = !section.premium || user?.subscriptionStatus === 'pro';
                  return (
                    <button
                      key={section.id}
                      onClick={() => handleSectionClick(section)}
                      className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-all ${
                        selectedSection === section.id
                          ? 'bg-accent/20 text-accent'
                          : canAccess
                            ? 'text-white/70 hover:text-white hover:bg-white/10'
                            : 'text-white/40 cursor-not-allowed'
                      }`}
                    >
                      <section.icon className="h-5 w-5 flex-shrink-0" />
                      <span className="flex-1">{section.name}</span>
                      {section.premium && user?.subscriptionStatus !== 'pro' && (
                        <div className="w-4 h-4 bg-amber-500/20 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-amber-400 rounded-full" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* State indicator */}
            <div className="gradient-card rounded-xl p-4 mt-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">{currentState}</span>
                </div>
                <div>
                  <div className="text-white font-medium">Current State</div>
                  <div className="text-white/70 text-sm">Auto-detected</div>
                </div>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            <div className="gradient-card rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">
                {currentSection?.title}
              </h2>

              <div className="prose prose-invert max-w-none">
                <p className="text-white/90 text-lg leading-relaxed">
                  {currentSection?.content}
                </p>
              </div>

              {/* Additional info boxes */}
              <div className="mt-8 space-y-4">
                <div className="glass-effect rounded-lg p-4">
                  <h4 className="text-white font-medium mb-2 flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2 text-amber-400" />
                    Important Notice
                  </h4>
                  <p className="text-white/80 text-sm">
                    This information is for educational purposes only and does not constitute legal advice. 
                    Laws may change, and individual circumstances vary. Consult with a qualified attorney 
                    for specific legal guidance.
                  </p>
                </div>

                <div className="glass-effect rounded-lg p-4">
                  <h4 className="text-white font-medium mb-2">Last Updated</h4>
                  <p className="text-white/80 text-sm">
                    This guide was last updated on December 15, 2024. Laws and procedures may have changed since then.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StateGuide;