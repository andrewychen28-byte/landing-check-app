import { Link } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View style={styles.accent} accessible={false} />
          <Text accessibilityRole="header" style={styles.title}>
            LandingCheck
          </Text>
          <Text style={styles.description}>
            Analyze your basketball landings to understand your balance, alignment, and control.
          </Text>
          <Link href="/camera" asChild>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Start Analysis"
              style={styles.button}>
              <SymbolView
                tintColor="#FFFFFF"
                name={{ ios: 'camera.fill', android: 'camera_alt', web: 'camera' }}
                size={22}
              />
              <Text style={styles.buttonText}>Start Analysis</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7F9',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'web' ? 112 : 48,
    paddingBottom: 48,
  },
  hero: {
    width: '100%',
    maxWidth: 440,
    alignItems: 'flex-start',
  },
  accent: {
    width: 48,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EA580C',
    marginBottom: 24,
  },
  title: {
    color: '#111827',
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: -1.5,
    marginBottom: 16,
  },
  description: {
    color: '#4B5563',
    fontSize: 18,
    lineHeight: 28,
    marginBottom: 32,
  },
  button: {
    width: '100%',
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: '#C2410C',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
});
