import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import AppShell from './src/AppShell';
import { LandingPage } from './src/screens/LandingPage';

export default function WebEntry() {
  const [showApp, setShowApp] = useState(false);

  if (!showApp) return <LandingPage onExplore={() => setShowApp(true)} />;

  return (
    <View style={styles.appStage}>
      <AppShell />
      <Pressable
        accessibilityRole="button"
        onPress={() => setShowApp(false)}
        style={({ pressed, hovered }) => [styles.backButton, hovered && styles.backHover, pressed && styles.backPressed]}
      >
        <Text style={styles.backLabel}>←  Website</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  appStage: { flex: 1, minHeight: '100%', backgroundColor: '#0B0914' },
  backButton: { position: 'absolute', zIndex: 1000, top: Platform.OS === 'web' ? 14 : 42, right: 16, paddingHorizontal: 13, minHeight: 38, borderRadius: 13, justifyContent: 'center', backgroundColor: '#21170F', borderWidth: 1, borderColor: '#F6D97888', ...Platform.select({ web: { boxShadow: '0 6px 22px rgba(0,0,0,0.3)', transitionDuration: '160ms', transitionProperty: 'transform, opacity' } }) },
  backHover: { transform: [{ translateY: -1 }] },
  backPressed: { opacity: 0.75, transform: [{ scale: 0.98 }] },
  backLabel: { color: '#FFF8EB', fontSize: 11, fontWeight: '800' },
});
