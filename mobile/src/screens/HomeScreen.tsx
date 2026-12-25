import React, { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Screen } from "../components/Screen";
import { createFixPlan, MAX_PROBLEM_LENGTH } from "../domain/fixEngine";
import { makeSavedFix, readSavedFixes, writeSavedFixes, type SavedFix } from "../domain/fixStorage";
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
  const [plan, setPlan] = useState<SavedFix | null>(null);
  const [history, setHistory] = useState<SavedFix[]>([]);
  const [historyReady, setHistoryReady] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(false);
  const [storageStatus, setStorageStatus] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    readSavedFixes()
      .then((saved) => {
        if (!mounted) return;
        setHistory(saved);
        setStorageAvailable(true);
      })
      .catch(() => {
        if (!mounted) return;
        setStorageAvailable(false);
        setStorageStatus("Device storage is unavailable. Plans can still be viewed, but cannot be saved.");
      })
      .finally(() => {
        if (mounted) setHistoryReady(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  async function buildPlan() {
    try {
      const saved = makeSavedFix(createFixPlan(problem, category));
      setPlan(saved);
      setShowHistory(false);
      setError("");
      if (!storageAvailable) {
        setStorageStatus("This plan is available now, but device storage is unavailable so it was not saved.");
        return;
      }
      const next = [saved, ...history.filter((item) => item.id !== saved.id)].slice(0, 50);
      setHistory(next);
      const persisted = await writeSavedFixes(next);
      setStorageStatus(persisted ? "Saved on this device." : "Could not save this plan. Check device storage and try again.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Please describe the problem first.");
      setPlan(null);
    }
  }

  async function deleteFix(id: string) {
    const next = history.filter((item) => item.id !== id);
    setHistory(next);
    if (plan?.id === id) setPlan(null);
    const persisted = await writeSavedFixes(next);
    setStorageStatus(persisted ? "Saved fixes updated." : "Could not update device storage.");
  }

  function clearHistory() {
    Alert.alert("Clear saved fixes?", "This will permanently remove all saved fixes from this device.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear all",
        style: "destructive",
        onPress: () => {
          setHistory([]);
          setPlan(null);
          void writeSavedFixes([]).then((persisted) => {
            setStorageStatus(persisted ? "Saved fixes cleared from this device." : "Could not update device storage.");
          });
        },
      },
    ]);
  }

  async function clearHistoryLegacy() {
    setHistory([]);
    setPlan(null);
    const persisted = await writeSavedFixes([]);
    setStorageStatus(persisted ? "Saved fixes cleared from this device." : "Could not update device storage.");
  }

  function openSavedFix(saved: SavedFix) {
    setPlan(saved);
    setProblem(saved.problem);
    setCategory(saved.category);
    setShowHistory(false);
  }

  function startAnother() {
    setProblem("");
    setPlan(null);
    setError("");
    setStorageStatus("");
  }

  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>PRACTICAL HELP FOR REAL LIFE</Text>
          <Text style={styles.title}>Life Fix AI</Text>
        </View>
        <View style={styles.headerActions}>
          <Pressable accessibilityRole="button" accessibilityLabel="My fixes" onPress={() => { setShowHistory((value) => !value); setPlan(null); }} style={styles.settings}>
            <Text style={styles.settingsText}>My fixes ({history.length})</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={onOpenSettings} style={styles.settings}>
            <Text style={styles.settingsText}>Settings</Text>
          </Pressable>
        </View>
      </View>

      {showHistory ? (
        <View>
          <Text style={styles.heading}>Your saved fixes</Text>
          <Text style={styles.body}>Saved plans stay on this device.</Text>
          {storageStatus ? <Text accessibilityLiveRegion="polite" style={styles.storageStatus}>{storageStatus}</Text> : null}
          {!historyReady ? <Text style={styles.body}>Loading saved fixes…</Text> : null}
          {historyReady && history.length === 0 ? <Text style={styles.empty}>No saved fixes yet. Build a plan and it will appear here.</Text> : null}
          {history.map((saved) => (
            <View key={saved.id} style={styles.historyItem}>
              <Pressable accessibilityRole="button" onPress={() => openSavedFix(saved)} style={styles.historyOpen}>
                <Text style={styles.historyCategory}>{saved.category}</Text>
                <Text style={styles.historyTitle}>{saved.title}</Text>
                <Text style={styles.historyProblem} numberOfLines={2}>{saved.problem}</Text>
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityLabel={`Delete ${saved.title}`} onPress={() => void deleteFix(saved.id)} style={styles.deleteButton}>
                <Text style={styles.deleteText}>Delete</Text>
              </Pressable>
            </View>
          ))}
          {history.length > 0 ? (
            <Pressable accessibilityRole="button" onPress={() => void clearHistory()} style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>Clear all saved fixes</Text>
            </Pressable>
          ) : null}
        </View>
      ) : (
        <>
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
            onPress={() => void buildPlan()}
            disabled={!problem.trim() || !historyReady}
            accessibilityState={{ disabled: !problem.trim() || !historyReady }}
            style={[styles.primaryButton, (!problem.trim() || !historyReady) && styles.disabledButton]}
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
              <Text accessibilityLiveRegion="polite" style={styles.storageStatus}>{storageStatus}</Text>
              <Pressable accessibilityRole="button" onPress={startAnother} style={styles.secondaryButton}>
                <Text style={styles.secondaryButtonText}>Start another fix</Text>
              </Pressable>
              <Text style={styles.disclaimer}>This is general, rule-based guidance, not generative AI or professional advice. Keyword safety checks can miss emergencies.</Text>
            </View>
          ) : null}
        </>
      )}

      {!showHistory ? (
        <View style={styles.note}>
          <Text style={styles.noteText}>If someone is in immediate danger, contact emergency services. Life Fix AI is not an emergency service.</Text>
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.xl },
  headerActions: { flexDirection: "row", gap: 6 },
  eyebrow: { color: palette.teal, fontSize: 10, fontWeight: "700", letterSpacing: 1.3, marginBottom: 5 },
  title: { color: palette.ink, fontSize: 30, fontWeight: "800" },
  settings: { borderWidth: 1, borderColor: palette.border, borderRadius: 14, paddingVertical: 10, paddingHorizontal: 11, backgroundColor: palette.surface },
  settingsText: { color: palette.ink, fontWeight: "600", fontSize: 12 },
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
  storageStatus: { color: palette.tealDark, fontSize: 12, fontWeight: "600", marginTop: spacing.md },
  secondaryButton: { marginTop: spacing.lg, borderWidth: 1, borderColor: palette.border, borderRadius: 12, padding: 13, alignItems: "center" },
  secondaryButtonText: { color: palette.tealDark, fontWeight: "700" },
  disclaimer: { color: palette.muted, fontSize: 11, lineHeight: 16, marginTop: spacing.md },
  note: { marginTop: spacing.xl, backgroundColor: palette.sand, borderRadius: 14, padding: spacing.md },
  noteText: { color: palette.muted, fontSize: 12, lineHeight: 18 },
  empty: { color: palette.muted, fontSize: 14, lineHeight: 21, padding: spacing.lg, backgroundColor: palette.surface, borderRadius: 14 },
  historyItem: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: palette.border, borderRadius: 14, backgroundColor: palette.surface, marginBottom: spacing.sm, overflow: "hidden" },
  historyOpen: { flex: 1, padding: spacing.md },
  historyCategory: { color: palette.teal, fontSize: 11, fontWeight: "800" },
  historyTitle: { color: palette.ink, fontSize: 15, fontWeight: "700", marginTop: 4 },
  historyProblem: { color: palette.muted, fontSize: 12, marginTop: 4 },
  deleteButton: { padding: spacing.md },
  deleteText: { color: palette.danger, fontSize: 12, fontWeight: "700" },
});
