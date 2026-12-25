import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Screen } from "../components/Screen";
import { createFixPlan, MAX_PROBLEM_LENGTH, type FixPlan } from "../domain/fixEngine";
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
  const [plan, setPlan] = useState<FixPlan | null>(null);
  const [error, setError] = useState("");

  function buildPlan() {
    try {
      setPlan(createFixPlan(problem, category));
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Please describe the problem first.");
      setPlan(null);
    }
  }

  function startAnother() {
    setProblem("");
    setPlan(null);
    setError("");
  }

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
      <Text style={styles.body}>Describe what is happening. Build a practical first-step plan.</Text>

      <TextInput
        accessibilityLabel="Describe your problem"
        multiline
        value={problem}
        onChangeText={(value) => {
          setProblem(value);
          if (error) setError("");
        }}
        placeholder="Tell us what's going on..."
        placeholderTextColor={palette.muted}
        maxLength={MAX_PROBLEM_LENGTH}
        style={styles.input}
        textAlignVertical="top"
      />
      <Text style={styles.counter}>{problem.length}/{MAX_PROBLEM_LENGTH}</Text>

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

      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
      <Pressable
        accessibilityRole="button"
        onPress={buildPlan}
        disabled={!problem.trim()}
        accessibilityState={{ disabled: !problem.trim() }}
        style={[styles.primaryButton, !problem.trim() && styles.disabledButton]}
      >
        <Text style={styles.primaryButtonText}>Build my plan</Text>
      </Pressable>

      {plan ? (
        <View accessibilityLiveRegion="polite" style={styles.plan}>
          <View style={styles.planHeader}>
            <View style={styles.planTitleGroup}>
              <Text style={styles.planEyebrow}>{plan.category.toUpperCase()} · {plan.urgency.toUpperCase()} PRIORITY</Text>
              <Text style={styles.planTitle}>{plan.title}</Text>
              <Text style={styles.body}>{plan.summary}</Text>
            </View>
          </View>
          {plan.urgency === "High" ? (
            <View style={styles.warning}>
              <Text style={styles.warningText}>Safety notice: if anyone may be in immediate danger, leave the area if safe and call 911 in the United States. This app is not an emergency service.</Text>
            </View>
          ) : null}
          <Text style={styles.planSectionTitle}>Step-by-step plan</Text>
          {plan.steps.map((step, index) => (
            <View key={`${index}-${step}`} style={styles.step}>
              <Text style={styles.stepNumber}>{index + 1}</Text>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
          <Text style={styles.planSectionTitle}>Things to watch out for</Text>
          {plan.watch.map((item, index) => <Text key={`${index}-${item}`} style={styles.watchText}>• {item}</Text>)}
          <Pressable accessibilityRole="button" onPress={startAnother} style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Start another fix</Text>
          </Pressable>
          <Text style={styles.disclaimer}>This is general, rule-based guidance, not generative AI or professional advice. Keyword safety checks can miss emergencies.</Text>
        </View>
      ) : null}

      <View style={styles.note}>
        <Text style={styles.noteText}>If someone is in immediate danger, contact emergency services. Life Fix AI is not an emergency service.</Text>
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
  input: { minHeight: 150, borderWidth: 1, borderColor: palette.border, borderRadius: 18, backgroundColor: palette.surface, padding: spacing.md, color: palette.ink, fontSize: 16 },
  counter: { color: palette.muted, fontSize: 11, textAlign: "right", marginTop: 5, marginBottom: spacing.lg },
  label: { color: palette.ink, fontSize: 15, fontWeight: "700", marginBottom: spacing.sm },
  categories: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { borderWidth: 1, borderColor: palette.border, borderRadius: 30, backgroundColor: palette.surface, paddingHorizontal: 13, paddingVertical: 10 },
  chipSelected: { backgroundColor: palette.teal, borderColor: palette.teal },
  chipText: { color: palette.ink, fontSize: 13, fontWeight: "600" },
  chipTextSelected: { color: "#FFFFFF" },
  primaryButton: { marginTop: spacing.lg, backgroundColor: palette.teal, borderRadius: 14, padding: 16, alignItems: "center" },
  disabledButton: { opacity: 0.45 },
  primaryButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },
  error: { color: palette.danger, marginTop: spacing.md, fontWeight: "600" },
  plan: { marginTop: spacing.xl, padding: spacing.lg, backgroundColor: palette.surface, borderRadius: 18, borderWidth: 1, borderColor: palette.border },
  planHeader: { marginBottom: spacing.md },
  planTitleGroup: { gap: 6 },
  planEyebrow: { color: palette.teal, fontSize: 10, fontWeight: "800", letterSpacing: 0.8 },
  planTitle: { color: palette.ink, fontSize: 21, fontWeight: "800" },
  warning: { backgroundColor: "#FCEDEA", borderRadius: 12, padding: spacing.md, marginBottom: spacing.md },
  warningText: { color: palette.danger, fontSize: 13, lineHeight: 19, fontWeight: "600" },
  planSectionTitle: { color: palette.ink, fontSize: 16, fontWeight: "800", marginTop: spacing.md, marginBottom: spacing.sm },
  step: { flexDirection: "row", gap: 10, marginBottom: spacing.md, alignItems: "flex-start" },
  stepNumber: { width: 25, height: 25, overflow: "hidden", borderRadius: 13, backgroundColor: palette.sand, color: palette.tealDark, textAlign: "center", textAlignVertical: "center", fontWeight: "800" },
  stepText: { flex: 1, color: palette.ink, fontSize: 14, lineHeight: 21 },
  watchText: { color: palette.muted, fontSize: 13, lineHeight: 20, marginBottom: 6 },
  secondaryButton: { marginTop: spacing.lg, borderWidth: 1, borderColor: palette.border, borderRadius: 12, padding: 13, alignItems: "center" },
  secondaryButtonText: { color: palette.tealDark, fontWeight: "700" },
  disclaimer: { color: palette.muted, fontSize: 11, lineHeight: 16, marginTop: spacing.md },
  note: { marginTop: spacing.xl, backgroundColor: palette.sand, borderRadius: 14, padding: spacing.md },
  noteText: { color: palette.muted, fontSize: 12, lineHeight: 18 },
});
