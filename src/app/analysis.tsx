import { Link } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AnalysisScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text accessibilityRole="header" style={styles.title}>Analysis</Text>
          <Text style={styles.description}>Analysis placeholder</Text>
          <Text style={styles.copy}>Landing analysis results will appear here.</Text>
          <Link href="/" dismissTo asChild>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Return to Home"
              style={styles.button}>
              <Text style={styles.buttonText}>Return to Home</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F7F9' },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'web' ? 112 : 48,
    paddingBottom: 48,
  },
  card: { width: '100%', maxWidth: 440, alignSelf: 'center' },
  title: { color: '#111827', fontSize: 34, fontWeight: '800', marginBottom: 12 },
  description: { color: '#C2410C', fontSize: 18, fontWeight: '800', marginBottom: 8 },
  copy: { color: '#4B5563', fontSize: 16, lineHeight: 24, marginBottom: 32 },
  button: {
    width: '100%',
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#C2410C',
  },
  buttonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
});
