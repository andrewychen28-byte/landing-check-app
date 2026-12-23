import { Link } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

export function CameraControls({ onFlip }: { onFlip: () => void }) {
  return (
    <>
      <View style={styles.topBar}>
        <Link href="/" dismissTo asChild>
          <Pressable accessibilityRole="button" style={styles.controlButton}>
            <Text style={styles.controlText}>Home</Text>
          </Pressable>
        </Link>
        <Text accessibilityRole="header" style={styles.screenLabel}>Camera Lab</Text>
      </View>

      <View style={styles.bottomBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Flip camera"
          onPress={onFlip}
          style={({ pressed }) => pressed ? styles.controlButtonPressed : styles.controlButton}>
          <Text style={styles.controlText}>Flip</Text>
        </Pressable>
        <Link href="/analysis" asChild>
          <Pressable accessibilityRole="button" style={styles.analysisButton}>
            <Text style={styles.analysisButtonText}>Analysis</Text>
          </Pressable>
        </Link>
      </View>
    </>
  );
}

export function StartingOverlay() {
  return (
    <View style={styles.startingOverlay} accessibilityLiveRegion="polite">
      <ActivityIndicator size="large" color="#FFFFFF" />
      <Text style={styles.startingText}>Starting camera…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    position: 'absolute',
    top: 56,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bottomBar: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 36,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  screenLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    textShadowColor: 'rgba(0,0,0,0.75)',
    textShadowRadius: 4,
  },
  controlButton: {
    minHeight: 48,
    minWidth: 88,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: 'rgba(17,24,39,0.82)',
    paddingHorizontal: 18,
  },
  controlButtonPressed: {
    minHeight: 48,
    minWidth: 88,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: 'rgba(194,65,12,0.95)',
    paddingHorizontal: 18,
  },
  controlText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  analysisButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#C2410C',
    paddingHorizontal: 20,
  },
  analysisButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  startingOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111827',
  },
  startingText: { color: '#E5E7EB', fontSize: 17, marginTop: 16 },
});
