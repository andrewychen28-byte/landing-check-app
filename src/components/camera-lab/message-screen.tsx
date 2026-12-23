import { Link } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

type MessageScreenProps = {
  title: string;
  copy: string;
  loading?: boolean;
  actionLabel?: string;
  onAction?: () => void;
};

export function MessageScreen({ title, copy, loading, actionLabel, onAction }: MessageScreenProps) {
  return (
    <View style={styles.permissionScreen}>
      <View style={styles.permissionCard}>
        <Text style={styles.eyebrow}>Camera Lab</Text>
        <Text accessibilityRole="header" style={styles.permissionTitle}>{title}</Text>
        <Text style={styles.permissionCopy}>{copy}</Text>
        {loading ? <ActivityIndicator color="#FFFFFF" style={styles.spinner} /> : null}
        {actionLabel ? (
          <Pressable
            accessibilityRole="button"
            onPress={onAction}
            style={({ pressed }) => pressed ? styles.primaryButtonPressed : styles.primaryButton}>
            <Text style={styles.primaryButtonText}>{actionLabel}</Text>
          </Pressable>
        ) : null}
        <Link href="/" dismissTo asChild>
          <Pressable accessibilityRole="button" style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Home</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  permissionScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111827',
    padding: 24,
  },
  permissionCard: { width: '100%', maxWidth: 440 },
  eyebrow: { color: '#FB923C', fontSize: 15, fontWeight: '800', marginBottom: 8 },
  permissionTitle: { color: '#FFFFFF', fontSize: 30, fontWeight: '800', marginBottom: 12 },
  permissionCopy: { color: '#E5E7EB', fontSize: 17, lineHeight: 24, marginBottom: 24 },
  spinner: { alignSelf: 'flex-start', marginBottom: 24 },
  primaryButton: {
    width: '100%',
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#C2410C',
  },
  primaryButtonPressed: {
    width: '100%',
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#9A3412',
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
  secondaryButton: {
    width: '100%',
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#9CA3AF',
    marginTop: 12,
  },
  secondaryButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
});
