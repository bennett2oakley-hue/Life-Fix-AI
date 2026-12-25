import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import App from "../../App";

describe("native Life Fix AI app", () => {
  test("renders native home intake and settings without a hosted web app", () => {
    render(<App />);
    expect(screen.getByText("Life Fix AI")).toBeTruthy();
    expect(screen.getByLabelText("Describe your problem")).toBeTruthy();
    expect(screen.getByLabelText("Problem category")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Settings" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Build my plan" }).props.accessibilityState.disabled).toBe(true);
  });

  test("builds a plan from a problem description", () => {
    render(<App />);
    fireEvent.changeText(screen.getByLabelText("Describe your problem"), "I cannot log in to my account");
    expect(screen.getByRole("button", { name: "Build my plan" }).props.accessibilityState.disabled).toBe(false);
    fireEvent.press(screen.getByRole("button", { name: "Build my plan" }));
    expect(screen.getByText("A simple tech troubleshooting path")).toBeTruthy();
    expect(screen.getByText("Step-by-step plan")).toBeTruthy();
    expect(screen.getByText(/Never share passwords/)).toBeTruthy();
  });

  test("routes an urgent hazard to safety guidance", () => {
    render(<App />);
    fireEvent.changeText(screen.getByLabelText("Describe your problem"), "There is a gas leak");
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
