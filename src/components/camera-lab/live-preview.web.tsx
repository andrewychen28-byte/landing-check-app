import { CameraView } from 'expo-camera';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { CameraControls, StartingOverlay } from './camera-controls';
import { CAMERA_START_TIMEOUT_MS, type LivePreviewProps } from './live-preview-props';
import { MessageScreen } from './message-screen';

// Pose detection is a native module, so the browser shows the camera only.
export function LivePreview({ facing, onFlip, onRetry }: LivePreviewProps) {
  const [status, setStatus] = useState<'starting' | 'ready' | 'unavailable'>('starting');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (status !== 'starting') return;
    const timer = setTimeout(() => setStatus('unavailable'), CAMERA_START_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [status]);

  if (status === 'unavailable') {
    return (
      <MessageScreen
        title="Camera Unavailable"
        copy={
          errorMessage ??
          'The camera did not start. It may be in use by another app, or this device may not have one.'
        }
        actionLabel="Retry"
        onAction={onRetry}
      />
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing={facing}
        onCameraReady={() => setStatus('ready')}
        onMountError={(event) => {
          setErrorMessage(event.message || null);
          setStatus('unavailable');
        }}
      />

      {status === 'starting' ? <StartingOverlay /> : null}
      <CameraControls onFlip={onFlip} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827' },
});
