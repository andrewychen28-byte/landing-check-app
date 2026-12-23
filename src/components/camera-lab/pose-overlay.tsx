import { StyleSheet } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';

import { CONNECTIONS, type PosePoints } from './pose';

export function PoseOverlay({ points }: { points: PosePoints }) {
  return (
    <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
      {CONNECTIONS.map(([from, to]) => {
        const a = points[from];
        const b = points[to];
        if (!a || !b) return null;
        return (
          <Line
            key={`${from}-${to}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="#FFFFFF"
            strokeWidth={4}
            strokeLinecap="round"
          />
        );
      })}
      {Object.entries(points).map(([name, point]) => (
        <Circle
          key={name}
          cx={point.x}
          cy={point.y}
          r={9}
          fill="#EA580C"
          stroke="#FFFFFF"
          strokeWidth={3}
        />
      ))}
    </Svg>
  );
}
