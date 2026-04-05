export type UserRole = 'consumer' | 'firm' | 'guest' | null;

export type ScreenID = 
  | 'splash'
  | 'role-select'
  | 'signup'
  | 'home' 
  | 'chat'
  | 'services'
  | 'submit'
  | 'deadlines'
  | 'cases'
  | 'profile'
  | 'matching'
  | 'doc-explainer'
  | 'explainer'
  | 'scam-checker'
  | 'cost-estimator'
  | 'emergency'
  | 'visa'
  | 'golden-visa'
  | 'news'
  | 'qa'
  | 'community'
  | 'passport'
  | 'case-detail'
  | 'templates'
  | 'firm-dashboard';

export interface ScreenProps {
  setScreen: (id: ScreenID) => void;
  setRole?: (role: UserRole) => void;
  activeRole?: UserRole;
  activeScreen?: ScreenID;
}

