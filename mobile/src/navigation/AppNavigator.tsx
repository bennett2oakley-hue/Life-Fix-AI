import React, { useState } from "react";
import { HomeScreen } from "../screens/HomeScreen";
import { SettingsScreen } from "../screens/SettingsScreen";

export function AppNavigator() {
  const [screen, setScreen] = useState<"home" | "settings">("home");
  if (screen === "settings") return <SettingsScreen onBack={() => setScreen("home")} />;
  return <HomeScreen onOpenSettings={() => setScreen("settings")} />;
}
