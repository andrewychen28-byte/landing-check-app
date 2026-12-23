import type { CameraType } from 'expo-camera';

// Neither camera library always reports an error when no camera can start, so stop waiting after this.
export const CAMERA_START_TIMEOUT_MS = 8000;

export type LivePreviewProps = {
  facing: CameraType;
  onFlip: () => void;
  onRetry: () => void;
};
