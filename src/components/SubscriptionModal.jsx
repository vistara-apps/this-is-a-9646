import React from 'react';
import { X, Check, Shield, Star } from 'lucide-react';

function SubscriptionModal({ onClose, onUpgrade }) {
  const plans = [
    {
      id: 'single_state',
      name: 'Single State Guide',
      price: '$0.99',
      period: 'one-time',
      description: 'Complete legal guide for your current state',
      features: [
        'Full state-specific legal information',
        'Basic rights scripts',
        'Emergency contacts list',
        'One-time purchase'
      ],
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro Subscription',
      price: '$4.99',
      period: 'monthly',
      description: 'Full access to all features and content',
      features: [
        'All 50 state legal guides',
        'Complete scripts library',
        'Incident recording & sharing',
        'Priority customer support',
        'Regular content updates',
        'Emergency contact alerts'
      ],
      popular: true
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Choose Your Plan</h2>
            <p className="text-white/70 mt-1">Unlock the full power of CiteRight</p>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative gradient-card rounded-xl p-6 transition-all duration-250 hover:bg-white/15 ${
                plan.popular ? 'ring-2 ring-accent' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-accent px-4 py-1 rounded-full flex items-center space-x-1">
                    <Star className="h-4 w-4 text-white" />
                    <span className="text-white text-sm font-medium">Most Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-3">
                  <span className="text-3xl font-bold text-white">{plan.price}</span>
                  <span className="text-white/70 ml-1">/{plan.period}</span>
                </div>
                <p className="text-white/70 text-sm">{plan.description}</p>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-white/90 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onUpgrade(plan.id)}
                className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-250 ${
                  plan.popular
                    ? 'bg-accent hover:bg-accent/90 text-white'
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                }`}
              >
                {plan.period === 'one-time' ? 'Purchase Now' : 'Start Pro Trial'}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <div className="glass-effect rounded-lg p-4 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Shield className="h-5 w-5 text-accent" />
              <span className="text-white font-medium">30-Day Money-Back Guarantee</span>
            </div>
            <p className="text-white/70 text-sm">
              Not satisfied? Get a full refund within 30 days, no questions asked.
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-white/50 text-xs">
            By subscribing, you agree to our Terms of Service and Privacy Policy.
            Cancel anytime from your account settings.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SubscriptionModal;