import React from 'react';
import { Shield, BookOpen, Mic, MapPin, TrendingUp, Users, Clock } from 'lucide-react';

function Dashboard({ user, currentState, onViewChange }) {
  const stats = [
    { label: 'Scripts Available', value: '127', icon: BookOpen, color: 'text-blue-400' },
    { label: 'Recordings Saved', value: '3', icon: Mic, color: 'text-green-400' },
    { label: 'Current State', value: currentState, icon: MapPin, color: 'text-purple-400' },
  ];

  const quickActions = [
    {
      title: 'Traffic Stop Script',
      description: 'Get your rights script for traffic stops',
      icon: Shield,
      action: () => onViewChange('scripts'),
      color: 'bg-blue-500/20 text-blue-400'
    },
    {
      title: 'State Legal Guide',
      description: `View ${currentState} specific laws and rights`,
      icon: BookOpen,
      action: () => onViewChange('guide'),
      color: 'bg-green-500/20 text-green-400'
    },
    {
      title: 'Start Recording',
      description: 'Discreetly record an interaction',
      icon: Mic,
      action: () => onViewChange('record'),
      color: 'bg-red-500/20 text-red-400'
    }
  ];

  const recentActivity = [
    { type: 'script', title: 'Traffic Stop Script accessed', time: '2 hours ago' },
    { type: 'guide', title: 'CA Legal Guide viewed', time: '1 day ago' },
    { type: 'recording', title: 'Incident recording saved', time: '3 days ago' },
  ];

  return (
    <div className="min-h-screen pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">
            Welcome back!
          </h1>
          <p className="text-white/70 mt-2">
            Your rights information is ready when you need it.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="gradient-card rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className="gradient-card rounded-xl p-6 text-left hover:bg-white/15 transition-all duration-250 group"
              >
                <div className={`inline-flex p-3 rounded-lg ${action.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <action.icon className="h-6 w-6" />
                </div>
                <h3 className="text-white font-semibold mb-2">{action.title}</h3>
                <p className="text-white/70 text-sm">{action.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Recent activity and subscription status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent activity */}
          <div className="gradient-card rounded-xl p-6">
            <h3 className="text-white font-semibold mb-4 flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Recent Activity
            </h3>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/5">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="text-white text-sm">{activity.title}</p>
                    <p className="text-white/50 text-xs">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Subscription status */}
          <div className="gradient-card rounded-xl p-6">
            <h3 className="text-white font-semibold mb-4 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Your Plan
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white text-lg font-medium">
                    {user.subscriptionStatus === 'pro' ? 'Pro Plan' : 'Free Plan'}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    user.subscriptionStatus === 'pro' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {user.subscriptionStatus === 'pro' ? 'Active' : 'Limited'}
                  </span>
                </div>
                <p className="text-white/70 text-sm">
                  {user.subscriptionStatus === 'pro' 
                    ? 'Access to all features and unlimited scripts' 
                    : 'Limited access - upgrade for full features'
                  }
                </p>
              </div>
              
              {user.subscriptionStatus === 'free' && (
                <button className="w-full bg-accent hover:bg-accent/90 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                  Upgrade to Pro
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;