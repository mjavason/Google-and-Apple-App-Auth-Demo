import { API_URL, FRONTEND_AUTH_URL } from '@/common/constants/env.constants';
import * as AuthSession from 'expo-auth-session';
import * as Crypto from 'expo-crypto';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { Alert, Button, Text, View } from 'react-native';

type AuthenticatedUser = {
  uid: string;
  email: string | null;
  name: string | null;
  photo?: string | null;
};

type SignInResponse = {
  success: boolean;
  uid?: string;
  email?: string | null;
  name?: string | null;
  photo?: string | null;
  message?: string;
};

WebBrowser.maybeCompleteAuthSession();

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<AuthenticatedUser | null>(null);

  async function signIn() {
    if (loading) return;

    try {
      setLoading(true);

      const state = Crypto.randomUUID();

      const redirectUri = AuthSession.makeRedirectUri({
        scheme: 'app',
        path: '/',
      });

      const loginUrl = new URL(FRONTEND_AUTH_URL);

      loginUrl.searchParams.set('state', state);
      loginUrl.searchParams.set('redirect_uri', redirectUri);

      console.log('[AUTH] Opening authentication session');

      const result = await WebBrowser.openAuthSessionAsync(
        loginUrl.toString(),
        redirectUri,
      );

      console.log('[AUTH] Browser result:', result.type);

      if (result.type !== 'success') {
        return;
      }

      const callbackUrl = new URL(result.url);

      const idToken = callbackUrl.searchParams.get('idToken');
      const returnedState = callbackUrl.searchParams.get('state');

      if (!idToken || returnedState !== state) {
        throw new Error('Invalid authentication response.');
      }

      console.log('[AUTH] Callback validated');

      const response = await fetch(`${API_URL}/firebase/sign-in`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idToken }),
      });

      const data: SignInResponse = await response.json();

      if (!response.ok || !data.success || typeof data.uid !== 'string') {
        throw new Error(data.message || 'Authentication failed.');
      }

      const authenticatedUser: AuthenticatedUser = {
        uid: data.uid,
        email: data.email ?? null,
        name: data.name ?? null,
        photo: data.photo ?? null,
      };

      setUser(authenticatedUser);

      Alert.alert('Success', `Welcome ${authenticatedUser.email ?? 'User'}`);
    } catch (error) {
      console.error('[AUTH] Sign-in error:', error);

      Alert.alert(
        'Authentication failed',
        error instanceof Error ? error.message : 'Unknown error',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        gap: 16,
      }}
    >
      {user ? (
        <>
          <Text>Authenticated</Text>
          <Text>{user.name}</Text>
          <Text>{user.email}</Text>
          <Text>{user.uid}</Text>
        </>
      ) : (
        <Text>Not authenticated</Text>
      )}

      <Button
        title={loading ? 'Signing in...' : 'Sign In With Social Auth'}
        onPress={signIn}
        disabled={loading}
      />
      <Button
        title={loading ? 'Signing in...' : 'Test Page'}
        onPress={() => {
          router.push('/test');
        }}
        disabled={loading}
      />
    </View>
  );
}
