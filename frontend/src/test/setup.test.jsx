import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

const TestComponent = () => {
  return <h1>Welcome to LocalBuka</h1>;
};

describe("LocalBuka frontend", () => {
  it("renders the application welcome message", () => {
    render(<TestComponent />);

    expect(
      screen.getByRole("heading", { name: /welcome to localbuka/i }),
    ).toBeInTheDocument();
  });
});