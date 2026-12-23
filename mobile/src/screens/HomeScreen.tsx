import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Screen } from "../components/Screen";
import { palette, spacing } from "../theme";

const CATEGORIES = [
  "Home & Repairs",
  "Money & Bills",
  "Work & Jobs",
  "Technology",
  "Travel",
  "Relationships",
  "Organization",
  "Other",
];

type Props = { onOpenSettings: () => void };

export function HomeScreen({ onOpenSettings }: Props) {
  const [problem, setProblem] = useState("");
  const [category, setCategory] = useState("Other");

  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>PRACTICAL HELP FOR REAL LIFE</Text>
          <Text style={styles.title}>Life Fix AI</Text>
        </View>
        <Pressable accessibilityRole="button" onPress={onOpenSettings} style={styles.settings}>
          <Text style={styles.settingsText}>Settings</Text>
        </Pressable>
      </View>

      <Text style={styles.heading}>What can we help you work through?</Text>
      <Text style={styles.body}>Describe what is happening. We’ll help you find a clear next step.</Text>

      <TextInput
        accessibilityLabel="Describe your problem"
        multiline
        value={problem}
        onChangeText={setProblem}
        placeholder="Tell us what's going on..."
        placeholderTextColor={palette.muted}
        maxLength={2000}
        style={styles.input}
        textAlignVertical="top"
      />

      <Text style={styles.label}>Choose a category</Text>
      <View accessibilityLabel="Problem category" accessibilityRole="radiogroup" style={styles.categories}>
        {CATEGORIES.map((item) => (
          <Pressable
            key={item}
            accessibilityRole="radio"
            accessibilityState={{ selected: category === item }}
            onPress={() => setCategory(item)}
            style={[styles.chip, category === item && styles.chipSelected]}
          >
            <Text style={[styles.chipText, category === item && styles.chipTextSelected]}>{item}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.note}>
        <Text style={styles.noteText}>If someone is in immediate danger, contact local emergency services. Life Fix AI is not an emergency service.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.xl },
  eyebrow: { color: palette.teal, fontSize: 10, fontWeight: "700", letterSpacing: 1.3, marginBottom: 5 },
  title: { color: palette.ink, fontSize: 30, fontWeight: "800" },
  settings: { borderWidth: 1, borderColor: palette.border, borderRadius: 14, paddingVertical: 10, paddingHorizontal: 14, backgroundColor: palette.surface },
  settingsText: { color: palette.ink, fontWeight: "600" },
  heading: { color: palette.ink, fontSize: 23, fontWeight: "700", lineHeight: 30, marginBottom: 8 },
  body: { color: palette.muted, fontSize: 15, lineHeight: 22, marginBottom: spacing.lg },
  input: { minHeight: 150, borderWidth: 1, borderColor: palette.border, borderRadius: 18, backgroundColor: palette.surface, padding: spacing.md, color: palette.ink, fontSize: 16, marginBottom: spacing.lg },
  label: { color: palette.ink, fontSize: 15, fontWeight: "700", marginBottom: spacing.sm },
  categories: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { borderWidth: 1, borderColor: palette.border, borderRadius: 30, backgroundColor: palette.surface, paddingHorizontal: 13, paddingVertical: 10 },
  chipSelected: { backgroundColor: palette.teal, borderColor: palette.teal },
  chipText: { color: palette.ink, fontSize: 13, fontWeight: "600" },
  chipTextSelected: { color: "#FFFFFF" },
  note: { marginTop: spacing.xl, backgroundColor: palette.sand, borderRadius: 14, padding: spacing.md },
  noteText: { color: palette.muted, fontSize: 12, lineHeight: 18 },
});
