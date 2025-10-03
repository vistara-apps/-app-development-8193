import React from 'react';
import { X, Check, Crown, Users } from 'lucide-react';

export function SubscriptionModal({ currentTier, onUpgrade, onClose }) {
  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      icon: null,
      features: [
        '10 scans per month',
        'Basic OCR text extraction',
        'Document storage',
        'Simple search'
      ],
      limitations: [
        'No translation',
        'No AI summaries',
        'No export to accounting tools'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$9.99',
      period: 'per month',
      icon: Crown,
      popular: true,
      features: [
        'Unlimited scans',
        'Multi-language translation',
        'AI-powered summaries',
        'Export to accounting tools',
        'Advanced search',
        'Priority support'
      ]
    },
    {
      id: 'team',
      name: 'Teams',
      price: '$29.99',
      period: 'per month',
      icon: Users,
      features: [
        'Everything in Pro',
        'Shared team workspaces',
        'Role-based access control',
        'Admin dashboard',
        'Team activity logs',
        'Custom integrations'
      ]
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-modal max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-text">Choose Your Plan</h2>
              <p className="text-text-muted">Upgrade to unlock powerful document intelligence features</p>
            </div>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-10 h-10 bg-bg-secondary rounded-lg hover:bg-surface-hover transition-colors"
            >
              <X className="w-5 h-5 text-text" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const isCurrent = plan.id === currentTier;
              
              return (
                <div
                  key={plan.id}
                  className={`relative bg-surface border-2 rounded-lg p-6 ${
                    plan.popular 
                      ? 'border-primary' 
                      : isCurrent 
                        ? 'border-accent' 
                        : 'border-border'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  {isCurrent && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-medium">
                        Current Plan
                      </span>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="text-center space-y-2">
                      {Icon && (
                        <div className="flex justify-center">
                          <Icon className="w-8 h-8 text-primary" />
                        </div>
                      )}
                      <h3 className="text-xl font-semibold text-text">{plan.name}</h3>
                      <div>
                        <span className="text-3xl font-bold text-text">{plan.price}</span>
                        <span className="text-text-muted text-sm">/{plan.period}</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <Check className="w-4 h-4 text-accent flex-shrink-0" />
                          <span className="text-sm text-text">{feature}</span>
                        </div>
                      ))}
                      
                      {plan.limitations && plan.limitations.map((limitation, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <X className="w-4 h-4 text-error flex-shrink-0" />
                          <span className="text-sm text-text-muted">{limitation}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => onUpgrade(plan.id)}
                      disabled={isCurrent}
                      className={`w-full py-3 rounded-lg font-medium transition-colors ${
                        isCurrent
                          ? 'bg-bg-secondary text-text-muted cursor-not-allowed'
                          : plan.popular
                            ? 'bg-primary text-white hover:bg-primary-hover'
                            : 'bg-accent text-white hover:bg-accent-hover'
                      }`}
                    >
                      {isCurrent ? 'Current Plan' : plan.id === 'free' ? 'Downgrade' : 'Upgrade'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center text-sm text-text-muted">
            <p>All plans include secure cloud storage and 24/7 customer support.</p>
            <p>Cancel anytime. No long-term contracts.</p>
          </div>
        </div>
      </div>
    </div>
  );
}