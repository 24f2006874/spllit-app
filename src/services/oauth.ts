import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import axios from 'axios';
import storage from './storage';

const POCKETBASE_URL = (process.env.EXPO_PUBLIC_POCKETBASE_URL || 'http://localhost:8090').replace('/api', '');

async function completeOAuthLogin(
  provider: 'google' | 'apple',
  code: string,
  state: string | null,
  redirectUri: string
) {
  try {
    const baseUrl = POCKETBASE_URL + '/api';
    const response = await axios.post(`${baseUrl}/oauth2-auth`, {
      provider,
      code,
      state: state || '',
      redirectUri,
      codeVerifier: '',
    });

    await storage.setItem('auth_token', response.data.token);
    await storage.setItem('user', JSON.stringify(response.data.record));

    return {
      success: true,
      data: response.data,
    };
  } catch (err: any) {
    return {
      success: false,
      error: err.response?.data?.message || 'OAuth login failed',
    };
  }
}

/**
 * Handle Google OAuth login
 */
export async function handleGoogleOAuth(): Promise<{ success: boolean; error?: string; data?: any }> {
  try {
    const redirectUrl = Linking.createURL('oauth/callback');
    const authUrl = `${POCKETBASE_URL}/api/oauth2-auth?provider=google&redirect_uri=${encodeURIComponent(redirectUrl)}`;

    const result = await WebBrowser.openAuthSessionAsync(authUrl, redirectUrl);

    if (result.type === 'success') {
      const url = new URL(result.url);
      const code = url.searchParams.get('code');
      const state = url.searchParams.get('state');

      if (code) {
        return await completeOAuthLogin('google', code, state, redirectUrl);
      }
    } else if (result.type === 'cancel') {
      return { success: false, error: 'Google login cancelled' };
    }

    return { success: false, error: 'Google login failed' };
  } catch (error: any) {
    console.error('Google OAuth error:', error);
    return {
      success: false,
      error: error.message || 'Google login error',
    };
  } finally {
    try {
      await WebBrowser.dismissBrowser();
    } catch {}
  }
}

/**
 * Handle Apple OAuth login
 */
export async function handleAppleOAuth(): Promise<{ success: boolean; error?: string; data?: any }> {
  try {
    const redirectUrl = Linking.createURL('oauth/callback');
    const authUrl = `${POCKETBASE_URL}/api/oauth2-auth?provider=apple&redirect_uri=${encodeURIComponent(redirectUrl)}`;

    const result = await WebBrowser.openAuthSessionAsync(authUrl, redirectUrl);

    if (result.type === 'success') {
      const url = new URL(result.url);
      const code = url.searchParams.get('code');
      const state = url.searchParams.get('state');

      if (code) {
        return await completeOAuthLogin('apple', code, state, redirectUrl);
      }
    } else if (result.type === 'cancel') {
      return { success: false, error: 'Apple login cancelled' };
    }

    return { success: false, error: 'Apple login failed' };
  } catch (error: any) {
    console.error('Apple OAuth error:', error);
    return {
      success: false,
      error: error.message || 'Apple login error',
    };
  } finally {
    try {
      await WebBrowser.dismissBrowser();
    } catch {}
  }
}