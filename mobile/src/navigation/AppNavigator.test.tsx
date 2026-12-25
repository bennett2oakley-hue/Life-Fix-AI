import React from "react";
import { describe, expect, jest, test } from "@jest/globals";
import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import App from "../../App";

jest.mock("expo-status-bar", () => ({ StatusBar: () => null }));

jest.mock("react-native-safe-area-context", () => {
  const ReactModule = require("react");
  const { View } = require("react-native");
  return {
    SafeAreaProvider: ({ children }: { children: React.ReactNode }) => ReactModule.createElement(View, null, children),
    SafeAreaView: ({ children, ...props }: { children: React.ReactNode; [key: string]: unknown }) => ReactModule.createElement(View, props, children),
  };
});

jest.mock("@react-native-async-storage/async-storage", () => ({
  getItem: jest.fn().mockResolvedValue(null),
  setItem: jest.fn().mockResolvedValue(undefined),
}));

describe("native Life Fix AI app", () => {
  test("renders native home intake and settings without a hosted web app", () => {
    render(<App />);
    expect(screen.getByText("Life Fix AI")).toBeTruthy();
    expect(screen.getByLabelText("Describe your problem")).toBeTruthy();
    expect(screen.getByLabelText("Problem category")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Settings" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Build my plan" }).props.accessibilityState.disabled).toBe(true);
  });

  test("builds and saves a plan, then lists it in My fixes", async () => {
    render(<App />);
    fireEvent.changeText(screen.getByLabelText("Describe your problem"), "I cannot log in to my account");
    await waitFor(() => expect(screen.getByRole("button", { name: "Build my plan" }).props.accessibilityState.disabled).toBe(false));
    fireEvent.press(screen.getByRole("button", { name: "Build my plan" }));
    expect(screen.getByText("A simple tech troubleshooting path")).toBeTruthy();
    expect(screen.getByText("Step-by-step plan")).toBeTruthy();
    expect(screen.getByText(/Never share passwords/)).toBeTruthy();
    await waitFor(() => expect(screen.getByText("Saved on this device.")).toBeTruthy());
    fireEvent.press(screen.getByRole("button", { name: "My fixes" }));
    expect(screen.getByText("Your saved fixes")).toBeTruthy();
    expect(screen.getByText("A simple tech troubleshooting path")).toBeTruthy();
  });

  test("routes an urgent hazard to safety guidance", async () => {
    render(<App />);
    fireEvent.changeText(screen.getByLabelText("Describe your problem"), "There is a gas leak");
    await waitFor(() => expect(screen.getByRole("button", { name: "Build my plan" }).props.accessibilityState.disabled).toBe(false));
    fireEvent.press(screen.getByRole("button", { name: "Build my plan" }));
    expect(screen.getByText("Safety comes first")).toBeTruthy();
    expect(screen.getByText(/Safety notice: if anyone may be in immediate danger/i)).toBeTruthy();
  });

  test("opens settings and returns to the home screen", () => {
    render(<App />);
    fireEvent.press(screen.getByRole("button", { name: "Settings" }));
    expect(screen.getByText("Settings")).toBeTruthy();
    fireEvent.press(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByLabelText("Describe your problem")).toBeTruthy();
  });
});
