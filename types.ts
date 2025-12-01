export type Page = 'home' | 'about' | 'stats' | 'tokenomic' | 'airdrop';

export interface NavItem {
  id: Page;
  label: string;
}

export interface UserStats {
  username: string;
  points: string;
  avatar: string;
}

export interface TokenDist {
  label: string;
  percentage: number;
  color: string;
}