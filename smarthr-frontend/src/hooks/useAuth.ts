import { useMemo } from 'react';
import { getProfile, isAuthenticated } from '../lib/auth';

export function useAuth() {
  const profile = useMemo(() => getProfile(), []);
  return {
    isAuthenticated: isAuthenticated(),
    profile
  };
}
