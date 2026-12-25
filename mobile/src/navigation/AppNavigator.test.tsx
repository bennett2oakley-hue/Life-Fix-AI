import React from "react";
import { describe, expect, jest, test } from "@jest/globals";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import App from "../../App";

jest.mock("expo-status-bar", () => ({ StatusBar: () => null }));

jest.mock("react-native-safe-area-context", () => ({
  SafeAreaProvider: ({ children }: { children: React.ReactNode }) => children,
  SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
}));

jest.mock("@react-native-async-storage/async-storage", () => ({
  getItem: (_key: string) => new Promise<string | null>((resolve) => setTimeout(() => resolve(null), 0)),
  setItem: async (_key: string, _value: string) => undefined,
}));

async function renderReadyApp() {
  let rendered: ReturnType<typeof render> | null = null;
  await act(async () => {
    rendered = render(<App />);
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  if (!rendered) throw new Error("App did not render");
  return rendered;
}

describe("native Life Fix AI app", () => {
  test("renders native home intake and settings without a hosted web app", async () => {
    await renderReadyApp();
    expect(screen.getByText("Life Fix AI")).toBeTruthy();
    expect(screen.getByLabelText("Describe your problem")).toBeTruthy();
    expect(screen.getByLabelText("Problem category")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Settings" })).toBeTruthy();
    const input = screen.getByLabelText("Describe your problem");
    fireEvent.changeText(input, "temporary");
    await waitFor(() => expect(screen.getByRole("button", { name: "Build my plan" }).props.accessibilityState.disabled).toBe(false));
    fireEvent.changeText(input, "");
    expect(screen.getByRole("button", { name: "Build my plan" }).props.accessibilityState.disabled).toBe(true);
  });

  test("builds and saves a plan, then lists it in My fixes", async () => {
    render(<App />);
    await act(async () => { await new Promise((resolve) => setTimeout(resolve, 0)); });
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
    await act(async () => { await new Promise((resolve) => setTimeout(resolve, 0)); });
    fireEvent.changeText(screen.getByLabelText("Describe your problem"), "There is a gas leak");
    await waitFor(() => expect(screen.getByRole("button", { name: "Build my plan" }).props.accessibilityState.disabled).toBe(false));
    fireEvent.press(screen.getByRole("button", { name: "Build my plan" }));
    expect(screen.getByText("Safety comes first")).toBeTruthy();
    expect(screen.getByText(/Safety notice: if anyone may be in immediate danger/i)).toBeTruthy();
    await waitFor(() => expect(screen.getByText("Saved on this device.")).toBeTruthy());
  });

  test("opens settings and returns to the home screen", async () => {
    render(<App />);
    await act(async () => { await new Promise((resolve) => setTimeout(resolve, 0)); });
    fireEvent.changeText(screen.getByLabelText("Describe your problem"), "temporary");
    await waitFor(() => expect(screen.getByRole("button", { name: "Build my plan" }).props.accessibilityState.disabled).toBe(false));
    fireEvent.press(screen.getByRole("button", { name: "Settings" }));
    expect(screen.getByText("Settings")).toBeTruthy();
    fireEvent.press(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByLabelText("Describe your problem")).toBeTruthy();
  });
});
