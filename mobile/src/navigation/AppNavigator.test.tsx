import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import App from "../../App";

describe("native Life Fix AI app shell", () => {
  test("renders the native home screen without a hosted web app", () => {
    render(<App />);
    expect(screen.getByText("Life Fix AI")).toBeTruthy();
    expect(screen.getByLabelText("Describe your problem")).toBeTruthy();
    expect(screen.getByLabelText("Problem category")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Settings" })).toBeTruthy();
  });

  test("opens settings and returns to the home screen", () => {
    render(<App />);
    fireEvent.press(screen.getByRole("button", { name: "Settings" }));
    expect(screen.getByText("Settings")).toBeTruthy();
    fireEvent.press(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByLabelText("Describe your problem")).toBeTruthy();
  });
});
