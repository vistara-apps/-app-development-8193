import React from 'react';
import { FileText, Crown, Users } from 'lucide-react';

export function Header({ subscription, onUpgrade, onTeamHub, showTeamHub }) {
  return (
    <header className="bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-text">DocuScan AI</h1>
              <p className="text-xs text-text-muted">Scan. Understand. Store.</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {showTeamHub && (
              <button
                onClick={onTeamHub}
                className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-text-muted hover:text-text transition-colors"
              >
                <Users className="w-4 h-4" />
                <span className="hidden sm:inline">Team Hub</span>
              </button>
            )}
            
            <div className="flex items-center space-x-2">
              {subscription.tier === 'free' && (
                <button
                  onClick={onUpgrade}
                  className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent-hover transition-colors"
                >
                  <Crown className="w-4 h-4" />
                  <span>Upgrade</span>
                </button>
              )}
              
              <div className="flex items-center space-x-2 px-3 py-2 bg-bg-secondary rounded-lg">
                <div className={`w-2 h-2 rounded-full ${
                  subscription.tier === 'free' ? 'bg-warning' :
                  subscription.tier === 'pro' ? 'bg-accent' : 'bg-primary'
                }`} />
                <span className="text-sm font-medium text-text capitalize">
                  {subscription.tier}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}