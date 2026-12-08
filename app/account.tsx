import { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [expiresIn, setExpiresIn] = useState<number | null>(null);

  useEffect(() => {
    if (!user) return;

    user.getIdToken().then((token) => {
      const payload = decodeTokenPayload(token);
      setExpiresIn(
        Math.round((payload.exp * 1000 - Date.now()) / 60000)
      );
    });
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Signed in as {user.email}</Text>

      {expiresIn !== null && (
        <Text style={styles.text}>Token expires in {expiresIn} min</Text>
      )}

      <Pressable style={styles.button} onPress={() => signOutUser()}>
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 20,
  },
  text: {
    fontSize: 18,
  },
  button: {
    minHeight: 44,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#2563eb',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});