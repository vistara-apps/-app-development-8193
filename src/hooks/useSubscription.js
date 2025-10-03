import { useState } from 'react';

export function useSubscription() {
  const [subscription, setSubscription] = useState({
    tier: 'free',
    scanQuota: 10,
    features: ['basic-ocr', 'document-storage', 'simple-search']
  });

  const upgradeSubscription = async (newTier) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const tierConfig = {
      free: {
        tier: 'free',
        scanQuota: 10,
        features: ['basic-ocr', 'document-storage', 'simple-search']
      },
      pro: {
        tier: 'pro',
        scanQuota: -1, // unlimited
        features: ['unlimited-scans', 'translation', 'ai-summaries', 'export', 'advanced-search']
      },
      team: {
        tier: 'team',
        scanQuota: -1, // unlimited
        features: ['unlimited-scans', 'translation', 'ai-summaries', 'export', 'advanced-search', 'team-workspaces', 'role-based-access']
      }
    };

    setSubscription(tierConfig[newTier]);
  };

  return {
    subscription,
    upgradeSubscription
  };
}