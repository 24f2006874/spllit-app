import { default as axios } from 'axios';
import storage from './storage';

// PocketBase API base URL
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8090/api';

interface SignupPayload {
  email: string;
  fullName: string;
  password: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface VerifyEmailPayload {
  email: string;
  code: string;
}

class APIClient {
  private client = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  constructor() {
    // Add token interceptor
    this.client.interceptors.request.use(async (config) => {
      const token = await storage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle errors
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          storage.removeItem('auth_token');
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Register new user
   */
  async signup(payload: SignupPayload) {
    try {
      const response = await this.client.post('/collections/users/records', {
        email: payload.email,
        fullName: payload.fullName,
        password: payload.password,
        passwordConfirm: payload.password,
        emailVisibility: true,
        verified: false,
      });

      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Signup failed',
      };
    }
  }

  /**
   * Login user
   */
  async login(payload: LoginPayload) {
    try {
      // PocketBase auth endpoint
      const response = await this.client.post('/collections/users/auth-with-password', {
        identity: payload.email,
        password: payload.password,
      });

      // Save token to AsyncStorage
      await storage.setItem('auth_token', response.data.token);
      await storage.setItem('user', JSON.stringify(response.data.record));

      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Login failed',
      };
    }
  }

  /**
   * Send verification code to email
   */
  async sendVerificationCode(email: string) {
    try {
      const response = await this.client.post('/collections/verifications/records', {
        email,
        code: Math.random().toString().slice(2, 8), // 6-digit code
        expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 min expiry
      });

      return {
        success: true,
        data: response.data,
      };
    } catch (err: any) {
      return {
        success: false,
        error: err.response?.data?.message || 'Failed to send code',
      };
    }
  }

  /**
   * Verify email with code
   */
  async verifyEmail(payload: VerifyEmailPayload) {
    try {
      const response = await this.client.post('/collections/verifications/confirm', {
        email: payload.email,
        code: payload.code,
      });

      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || 'Verification failed',
      };
    }
  }

  /**
   * Get current user profile
   */
  async getCurrentUser() {
    try {
      const userJson = await storage.getItem('user');
      if (!userJson) return null;
      return JSON.parse(userJson);
    } catch {
      return null;
    }
  }

/**
   * Logout
   */
  async logout() {
    await storage.removeItem('auth_token');
    await storage.removeItem('user');
  }
}

export default new APIClient();
