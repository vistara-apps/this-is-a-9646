import { useState } from 'react';

export function useUser() {
  const [user, setUser] = useState(null);

  const login = () => {
    // Mock user login
    setUser({
      userId: 'user123',
      email: 'user@example.com',
      subscriptionStatus: 'free',
      emergencyContacts: [],
    });
  };

  const upgradeUser = (plan) => {
    setUser(prev => ({
      ...prev,
      subscriptionStatus: plan === 'pro' ? 'pro' : 'single_state',
    }));
  };

  const logout = () => {
    setUser(null);
  };

  return { user, login, upgradeUser, logout };
}