import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import {
  Delegate,
  RunningMode,
  usePoseDetection,
  type DetectionCallbacks,
  type PoseDetectionOptions,
  type PoseDetectionResultBundle,
} from 'react-native-mediapipe-posedetection';
import {
  Camera,
  useCameraDevice,
  useCameraFormat,
  type CameraDevice,
} from 'react-native-vision-camera';

import { CameraControls, StartingOverlay } from './camera-controls';
import { CAMERA_START_TIMEOUT_MS, type LivePreviewProps } from './live-preview-props';
import { MessageScreen } from './message-screen';
import { isUsablePose, toScreenPoints, type PosePoints } from './pose';
import { PoseOverlay } from './pose-overlay';

const MODEL = 'pose_landmarker_lite.task';

// Keep "Pose detected" through short dropouts so the label does not flicker. To be tuned.
const POSE_LOST_AFTER_MS = 500;

const DETECTOR_OPTIONS: Partial<PoseDetectionOptions> = {
  numPoses: 1,
  delegate: Delegate.GPU,
  mirrorMode: 'mirror-front-only',
  // iPhone frames arrive sideways while the phone is upright, but the library reports them as
  // upright. These two values tell MediaPipe which way is up and rotate its points to match.
  ...(Platform.OS === 'ios'
    ? { forceOutputOrientation: 'landscape-left', forceCameraOrientation: 'portrait' }
    : null),
};

export function LivePreview({ facing, onFlip, onRetry }: LivePreviewProps) {
  const device = useCameraDevice(facing);

  if (!device) {
    return (
      <MessageScreen
        title="Camera Unavailable"
        copy="No camera was found on this device."
        actionLabel="Retry"
        onAction={onRetry}
      />
    );
  }
  return <PosePreview device={device} onFlip={onFlip} onRetry={onRetry} />;
}

type PosePreviewProps = Omit<LivePreviewProps, 'facing'> & { device: CameraDevice };

function PosePreview({ device, onFlip, onRetry }: PosePreviewProps) {
  const [status, setStatus] = useState<'starting' | 'ready' | 'unavailable'>('starting');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [detector, setDetector] = useState<'waiting' | 'running' | 'failed'>('waiting');
  const [points, setPoints] = useState<PosePoints>({});
  const [poseDetected, setPoseDetected] = useState(false);
  const lastUsableAt = useRef(0);

  const format = useCameraFormat(device, [
    { videoAspectRatio: 16 / 9 },
    { videoResolution: { width: 1280, height: 720 } },
    { fps: 30 },
  ]);

  const onResults = useCallback<DetectionCallbacks<PoseDetectionResultBundle>['onResults']>(
    (bundle, coordinator) => {
      setDetector('running');
      const next = toScreenPoints(
        bundle.results[0]?.landmarks[0],
        coordinator.getFrameDims(bundle),
        coordinator
      );
      setPoints(next);
      const now = Date.now();
      if (isUsablePose(next)) lastUsableAt.current = now;
      setPoseDetected(now - lastUsableAt.current < POSE_LOST_AFTER_MS);
    },
    []
  );
  const onError = useCallback(() => setDetector('failed'), []);

  const solution = usePoseDetection(
    { onResults, onError },
    RunningMode.LIVE_STREAM,
    MODEL,
    DETECTOR_OPTIONS
  );

  const { cameraDeviceChangeHandler } = solution;
  useEffect(() => cameraDeviceChangeHandler(device), [cameraDeviceChangeHandler, device]);

  useEffect(() => {
    if (status !== 'starting') return;
    const timer = setTimeout(() => setStatus('unavailable'), CAMERA_START_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [status]);

  // The library only logs a missing or broken model, so notice when no results ever arrive.
  useEffect(() => {
    if (status !== 'ready' || detector !== 'waiting') return;
    const timer = setTimeout(() => setDetector('failed'), CAMERA_START_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [status, detector]);

  if (status === 'unavailable' || detector === 'failed') {
    const cameraFailed = status === 'unavailable';
    return (
      <MessageScreen
        title={cameraFailed ? 'Camera Unavailable' : 'Pose Detection Unavailable'}
        copy={
          cameraFailed
            ? (errorMessage ?? 'The camera did not start. It may be in use by another app.')
            : 'The camera works, but the pose detector did not start.'
        }
        actionLabel="Retry"
        onAction={onRetry}
      />
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        format={format}
        isActive
        // Keep frames unmirrored; the overlay mirrors its points to match the front preview.
        isMirrored={false}
        outputOrientation="preview"
        pixelFormat="rgb"
        resizeMode="cover"
        frameProcessor={solution.frameProcessor}
        onLayout={solution.cameraViewLayoutChangeHandler}
        onOutputOrientationChanged={solution.cameraOrientationChangedHandler}
        onStarted={() => setStatus('ready')}
        onError={(error) => {
          setErrorMessage(error.message);
          setStatus('unavailable');
        }}
      />

      {status === 'starting' ? (
        <StartingOverlay />
      ) : (
        <>
          <PoseOverlay points={points} />
          <View style={styles.statusCard} accessibilityLiveRegion="polite" pointerEvents="none">
            <Text style={styles.statusTitle}>
              {poseDetected ? 'Pose detected' : 'Looking for a pose'}
            </Text>
            {poseDetected ? null : (
              <Text style={styles.statusHint}>
                Step back until your shoulders, hips, knees, and ankles are in view.
              </Text>
            )}
          </View>
        </>
      )}

      <CameraControls onFlip={onFlip} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827' },
  statusCard: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 104,
    alignItems: 'center',
    borderRadius: 14,
    backgroundColor: 'rgba(17,24,39,0.88)',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  statusTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
  statusHint: {
    color: '#E5E7EB',
    fontSize: 15,
    lineHeight: 21,
    marginTop: 4,
    textAlign: 'center',
  },
});
