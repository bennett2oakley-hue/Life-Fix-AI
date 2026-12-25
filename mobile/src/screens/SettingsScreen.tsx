import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Screen } from "../components/Screen";
import { palette, spacing } from "../theme";

type Props = { onBack: () => void };

export function SettingsScreen({ onBack }: Props) {
  return (
    <Screen>
      <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={onBack} style={styles.back}>
        <Text style={styles.backText}>‹  Back</Text>
      </Pressable>
      <Text style={styles.title}>Settings</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>AI assistant</Text>
        <Text style={styles.body}>The AI provider connection is planned but is not available in this version. The current app does not send your problems to an AI model.</Text>
        <Text style={styles.status}>Bring-your-own-key setup is not implemented yet.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Your information</Text>
        <Text style={styles.body}>Saved fixes are stored locally on this device. They are not uploaded or synced to an account. You can delete individual fixes or clear your saved history from My fixes. Avoid entering passwords, verification codes, payment details, or other secrets.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { alignSelf: "flex-start", paddingVertical: 8, paddingRight: 16, marginBottom: spacing.lg },
  backText: { color: palette.teal, fontSize: 16, fontWeight: "700" },
  title: { color: palette.ink, fontSize: 28, fontWeight: "800", marginBottom: spacing.lg },
  card: { backgroundColor: palette.surface, borderRadius: 18, borderWidth: 1, borderColor: palette.border, padding: spacing.lg, marginBottom: spacing.md },
  cardTitle: { color: palette.ink, fontSize: 17, fontWeight: "700", marginBottom: 8 },
  body: { color: palette.muted, fontSize: 14, lineHeight: 21 },
  status: { color: palette.tealDark, fontWeight: "600", marginTop: spacing.md },
});
