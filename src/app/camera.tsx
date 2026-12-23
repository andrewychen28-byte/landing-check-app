import { useCallback, useEffect, useState } from 'react';
import { AppState, Linking, StyleSheet, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { CameraType, useCameraPermissions } from 'expo-camera';

import { LivePreview } from '@/components/camera-lab/live-preview';
import { MessageScreen } from '@/components/camera-lab/message-screen';

export default function CameraLabScreen() {
  const [permission, requestPermission, refreshPermission] = useCameraPermissions();
  const [requestFailed, setRequestFailed] = useState(false);
  const [facing, setFacing] = useState<CameraType>('back');
  const [isFocused, setIsFocused] = useState(true);
  const [appState, setAppState] = useState(AppState.currentState);
  const [attempt, setAttempt] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setIsFocused(true);
      return () => setIsFocused(false);
    }, [])
  );

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      setAppState(nextState);
      if (nextState === 'active') {
        // Picks up a change made in Settings.
        refreshPermission().catch(() => {});
      }
    });
    return () => subscription.remove();
  }, [refreshPermission]);

  const askForPermission = async () => {
    setRequestFailed(false);
    try {
      await requestPermission();
    } catch {
      setRequestFailed(true);
    }
  };

  if (!permission) {
    return (
      <MessageScreen title="Loading Camera" copy="Checking camera permission…" loading />
    );
  }

  if (!permission.granted) {
    if (!permission.canAskAgain) {
      return (
        <MessageScreen
          title="Camera Access Denied"
          copy="Camera access is turned off. Open Settings to enable it, then come back."
          actionLabel="Open Settings"
          onAction={() => void Linking.openSettings()}
        />
      );
    }
    const denied = permission.status === 'denied';
    return (
      <MessageScreen
        title={denied ? 'Camera Access Denied' : 'Camera Permission'}
        copy={
          requestFailed
            ? 'The permission request did not finish. Please try again.'
            : 'Camera access is needed to show the live preview.'
        }
        actionLabel={denied || requestFailed ? 'Try Again' : 'Allow Camera'}
        onAction={() => void askForPermission()}
      />
    );
  }

  // Only one preview can run at a time, so release the camera when this screen is not in use.
  if (!isFocused || appState !== 'active') {
    return <View style={styles.container} />;
  }

  return (
    <LivePreview
      key={`${facing}-${attempt}`}
      facing={facing}
      onFlip={() => setFacing((current) => (current === 'back' ? 'front' : 'back'))}
      onRetry={() => setAttempt((current) => current + 1)}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827' },
});
