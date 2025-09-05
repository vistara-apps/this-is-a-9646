import React from 'react';
import { Shield, Play, Star, CheckCircle } from 'lucide-react';

function Hero({ onGetStarted }) {
  const features = [
    'Instant rights scripts for any situation',
    'State-specific legal information', 
    'Discreet incident recording',
    'Emergency contact alerts'
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800" />
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-overlay filter blur-xl animate-pulse" />
        <div className="absolute top-60 right-10 w-96 h-96 bg-accent rounded-full mix-blend-overlay filter blur-xl animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Hero content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Your Rights,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">
                Instantly Accessible
              </span>
            </h1>
            
            <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto lg:mx-0">
              Get clear, concise scripts and state-specific legal information for police interactions. 
              Protect yourself with knowledge when it matters most.
            </p>

            <div className="mt-8 space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center justify-center lg:justify-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-white/90">{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={onGetStarted}
                className="bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-250 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Get Started Free
              </button>
              
              <button className="glass-effect text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-250 hover:bg-white/20 flex items-center justify-center space-x-2">
                <Play className="h-5 w-5" />
                <span>Watch Demo</span>
              </button>
            </div>

            <div className="mt-8 flex items-center justify-center lg:justify-start space-x-4 text-white/60 text-sm">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                ))}
              </div>
              <span>Trusted by 10,000+ users</span>
            </div>
          </div>

          {/* Right column - Dashboard preview */}
          <div className="relative">
            <div className="gradient-card rounded-xl p-6 shadow-2xl">
              <div className="space-y-4">
                {/* Mock stats cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-effect rounded-lg p-4">
                    <div className="text-accent text-2xl font-bold">$0.01</div>
                    <div className="text-white/80 text-sm">Per Script</div>
                  </div>
                  <div className="glass-effect rounded-lg p-4">
                    <div className="text-accent text-2xl font-bold">14,356</div>
                    <div className="text-white/80 text-sm">Scripts Served</div>
                  </div>
                </div>

                {/* Mock script preview */}
                <div className="glass-effect rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-white font-medium">Traffic Stop Script</h3>
                    <Shield className="h-5 w-5 text-accent" />
                  </div>
                  <div className="text-white/70 text-sm leading-relaxed">
                    "I am exercising my right to remain silent. I do not consent to any searches..."
                  </div>
                  <button className="w-full bg-accent/20 hover:bg-accent/30 text-accent px-4 py-2 rounded-md text-sm font-medium transition-colors">
                    View Full Script
                  </button>
                </div>

                {/* Mock state indicator */}
                <div className="glass-effect rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">CA</span>
                    </div>
                    <div>
                      <div className="text-white font-medium">California Laws</div>
                      <div className="text-white/70 text-sm">Updated this month</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;