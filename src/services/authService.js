import api from './api';

// Authentication service for login, signup, and user management
export const authService = {
  // User registration
  signup: async (userData) => {
    try {
      const response = await api.post('/auth/signup', userData);
      return response.data;
    } catch (error) {
      throw new Error(`Registration failed: ${error.response?.data?.message || error.message}`);
    }
  },

  // User login
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      const { token, user } = response.data;
      
      // Store token and user data in localStorage
      localStorage.setItem('authToken', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return response.data;
    } catch (error) {
      throw new Error(`Login failed: ${error.response?.data?.message || error.message}`);
    }
  },

  // User logout
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local storage regardless of API response
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
  },

  // Get current user profile
  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get user profile: ${error.message}`);
    }
  },

  // Update user profile
  updateProfile: async (userData) => {
    try {
      const response = await api.put('/auth/profile', userData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to update profile: ${error.response?.data?.message || error.message}`);
    }
  },

  // Change password
  changePassword: async (passwordData) => {
    try {
      const response = await api.put('/auth/password', passwordData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to change password: ${error.response?.data?.message || error.message}`);
    }
  },

  // Request password reset
  requestPasswordReset: async (email) => {
    try {
      const response = await api.post('/auth/forgot-password', { email });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to request password reset: ${error.response?.data?.message || error.message}`);
    }
  },

  // Reset password with token
  resetPassword: async (token, newPassword) => {
    try {
      const response = await api.post('/auth/reset-password', {
        token,
        password: newPassword
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to reset password: ${error.response?.data?.message || error.message}`);
    }
  },

  // Verify email
  verifyEmail: async (token) => {
    try {
      const response = await api.post('/auth/verify-email', { token });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to verify email: ${error.response?.data?.message || error.message}`);
    }
  },

  // Resend verification email
  resendVerification: async () => {
    try {
      const response = await api.post('/auth/resend-verification');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to resend verification: ${error.response?.data?.message || error.message}`);
    }
  },

  // Enable two-factor authentication
  enable2FA: async () => {
    try {
      const response = await api.post('/auth/2fa/enable');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to enable 2FA: ${error.response?.data?.message || error.message}`);
    }
  },

  // Disable two-factor authentication
  disable2FA: async (code) => {
    try {
      const response = await api.post('/auth/2fa/disable', { code });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to disable 2FA: ${error.response?.data?.message || error.message}`);
    }
  },

  // Verify two-factor authentication code
  verify2FA: async (code) => {
    try {
      const response = await api.post('/auth/2fa/verify', { code });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to verify 2FA code: ${error.response?.data?.message || error.message}`);
    }
  }
};

export default authService;
