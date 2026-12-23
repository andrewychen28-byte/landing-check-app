import type { Landmark, ViewCoordinator } from 'react-native-mediapipe-posedetection';

// MediaPipe pose landmark numbers for the joints that matter in a landing.
const JOINTS = {
  leftShoulder: 11,
  rightShoulder: 12,
  leftHip: 23,
  rightHip: 24,
  leftKnee: 25,
  rightKnee: 26,
  leftAnkle: 27,
  rightAnkle: 28,
} as const;

export type JointName = keyof typeof JOINTS;
export type PosePoints = Partial<Record<JointName, { x: number; y: number }>>;

export const CONNECTIONS: [JointName, JointName][] = [
  ['leftShoulder', 'rightShoulder'],
  ['leftHip', 'rightHip'],
  ['leftShoulder', 'leftHip'],
  ['leftHip', 'leftKnee'],
  ['leftKnee', 'leftAnkle'],
  ['rightShoulder', 'rightHip'],
  ['rightHip', 'rightKnee'],
  ['rightKnee', 'rightAnkle'],
];

/** How sure MediaPipe must be that a joint is visible. A starting value, to be tuned. */
const MIN_VISIBILITY = 0.5;

/** Returns the joints that are clearly in the picture, in screen coordinates. */
export function toScreenPoints(
  landmarks: Landmark[] | undefined,
  frame: { width: number; height: number },
  coordinator: ViewCoordinator
): PosePoints {
  const points: PosePoints = {};
  if (!landmarks) return points;
  for (const name of Object.keys(JOINTS) as JointName[]) {
    const landmark = landmarks[JOINTS[name]];
    // MediaPipe also guesses joints that are hidden or outside the frame; leave those out.
    if (!landmark || (landmark.visibility ?? 0) < MIN_VISIBILITY) continue;
    if (landmark.x < 0 || landmark.x > 1 || landmark.y < 0 || landmark.y > 1) continue;
    points[name] = coordinator.convertPoint(frame, landmark);
  }
  return points;
}

/** A pose is usable when one side of the body is visible from shoulder to ankle. */
export function isUsablePose(points: PosePoints): boolean {
  return Boolean(
    (points.leftShoulder && points.leftHip && points.leftKnee && points.leftAnkle) ||
      (points.rightShoulder && points.rightHip && points.rightKnee && points.rightAnkle)
  );
}
