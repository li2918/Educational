import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { StageBadge } from "@/components/ui/badges";
import { useI18n } from "@/lib/i18n/LanguageProvider";

function Toggle() {
  const { d, toggle } = useI18n();
  return (
    <div>
      <span data-testid="title">{d.dashboard.title}</span>
      <button onClick={toggle}>switch</button>
    </div>
  );
}

describe("i18n", () => {
  beforeEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("defaults to Chinese and toggles to English", () => {
    render(
      <LanguageProvider>
        <Toggle />
      </LanguageProvider>,
    );
    expect(screen.getByTestId("title").textContent).toBe("工作台");
    fireEvent.click(screen.getByText("switch"));
    expect(screen.getByTestId("title").textContent).toBe("Dashboard");
  });

  it("StageBadge renders localized stage label", () => {
    render(
      <LanguageProvider>
        <StageBadge stage="deal" />
      </LanguageProvider>,
    );
    expect(screen.getByText("成交")).toBeInTheDocument();
  });
});
