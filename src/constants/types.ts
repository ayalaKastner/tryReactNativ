
export const TIERS = ['BASIC', 'PREMIUM', 'VIP'] as const;

export type Tier = typeof TIERS[number];

export type AppAction =
  | { type: 'UPGRADE_TIER'; newTier: Tier }
  | { type: 'RESET_USER' };