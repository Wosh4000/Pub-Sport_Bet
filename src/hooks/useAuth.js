import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

// Custom hook for authentication
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

// Custom hook for checking if user is authenticated
export const useIsAuthenticated = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated;
};

// Custom hook for getting current user
export const useCurrentUser = () => {
  const { user } = useAuth();
  return user;
};

// Custom hook for authentication loading state
export const useAuthLoading = () => {
  const { isLoading } = useAuth();
  return isLoading;
};

// Custom hook for authentication error
export const useAuthError = () => {
  const { error, clearError } = useAuth();
  return { error, clearError };
};

export default useAuth;
