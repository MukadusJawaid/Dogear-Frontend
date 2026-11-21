import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { PlanSwitcher } from "@/components/organisms/PlanSwitcher";
import { pricingContent } from "@/data";

describe("PlanSwitcher", () => {
  const setup = () => {
    render(<PlanSwitcher {...pricingContent.plans} />);
    return userEvent.setup();
  };

  it("starts on Free with Pro-only features dimmed and tagged", () => {
    setup();
    expect(screen.getByRole("tab", { name: "Free" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("$0")).toBeInTheDocument();
    const teamRoles = screen.getByText("Team roles").closest("li");
    expect(teamRoles).toHaveClass("opacity-45");
    expect(screen.getAllByText("PRO").length).toBe(3);
  });

  it("switches to Pro: price changes and every feature is enabled", async () => {
    const user = setup();
    await user.click(screen.getByRole("tab", { name: "Pro" }));
    expect(screen.getByRole("tab", { name: "Pro" })).toHaveAttribute("aria-selected", "true");
    expect(await screen.findByText(pricingContent.plans.plans[1].price)).toBeInTheDocument();
    expect(screen.getByText("Team roles").closest("li")).not.toHaveClass("opacity-45");
  });

  it("links tabs to their panel for assistive tech", () => {
    setup();
    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveAttribute("aria-labelledby", "plan-tab-free");
    expect(screen.getByRole("tab", { name: "Free" })).toHaveAttribute("aria-controls", panel.id);
  });
});
