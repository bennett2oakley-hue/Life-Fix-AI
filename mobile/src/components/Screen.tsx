import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { palette, spacing } from "../theme";

export function Screen({ children }: React.PropsWithChildren) {
  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.inner}>{children}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.background },
  content: { flexGrow: 1, padding: spacing.lg },
  inner: { width: "100%", maxWidth: 640, alignSelf: "center" },
});
