import type { ReactNode } from "react";
import { Pressable, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export function CataloguePage({ children }: { children: ReactNode }) {
  return (
    <ThemedView style={styles.page}>
      <SafeAreaView style={styles.page} edges={["top", "left", "right"]}>
        <ScrollView contentContainerStyle={styles.content}>
          {children}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

export function CatalogueAction({
  label,
  onPress,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.action, disabled && styles.disabled]}
    >
      <ThemedText type="link">{label}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: {
    padding: 20,
    paddingBottom: 48,
    gap: 16,
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
  },
  action: { minHeight: 48, padding: 12, justifyContent: "center" },
  disabled: { opacity: 0.5 },
});
