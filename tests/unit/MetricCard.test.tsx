import "@testing-library/jest-dom/vitest";
import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MetricCard } from "../../src/components/MetricCard";

describe("MetricCard", () => {
  it("renders title, value, and percentage change", () => {
    const { getByText } = render(
      <MetricCard title="Total Revenue" value="$52,500" change="+18.4%" />
    );
    expect(getByText("Total Revenue")).toBeInTheDocument();
    expect(getByText("$52,500")).toBeInTheDocument();
    expect(getByText("+18.4%")).toBeInTheDocument();
  });
});