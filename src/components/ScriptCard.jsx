import React from 'react';
import { Shield, Lock, Play } from 'lucide-react';

function ScriptCard({ script, onClick, isPremium, userHasPremium }) {
  const canAccess = !isPremium || userHasPremium;

  return (
    <div
      onClick={() => onClick(script)}
      className={`gradient-card rounded-xl p-6 transition-all duration-250 hover:bg-white/15 cursor-pointer group ${
        !canAccess ? 'opacity-75' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-accent/20 p-2 rounded-lg">
            <Shield className="h-5 w-5 text-accent" />
          </div>
          {isPremium && !userHasPremium && (
            <div className="bg-amber-500/20 p-1 rounded">
              <Lock className="h-4 w-4 text-amber-400" />
            </div>
          )}
        </div>
        <Play className="h-5 w-5 text-white/50 group-hover:text-white transition-colors" />
      </div>

      <h3 className="text-white font-semibold mb-2">{script.title}</h3>
      <p className="text-white/70 text-sm mb-4">{script.description}</p>

      <div className="flex items-center justify-between">
        <span className={`text-xs px-2 py-1 rounded-full ${
          isPremium
            ? 'bg-amber-500/20 text-amber-400'
            : 'bg-green-500/20 text-green-400'
        }`}>
          {isPremium ? 'Premium' : 'Free'}
        </span>
        
        {canAccess ? (
          <span className="text-accent text-sm font-medium">View Script →</span>
        ) : (
          <span className="text-amber-400 text-sm font-medium">Upgrade Required</span>
        )}
      </div>
    </div>
  );
}

export default ScriptCard;