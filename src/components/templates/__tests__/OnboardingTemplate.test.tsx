import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { onboardingContent as c } from "@/data";
import { OnboardingTemplate } from "../OnboardingTemplate";

const roles = [
  { key: "developer", name: "Developer" },
  { key: "pm", name: "Project Manager" },
  { key: "mystery", name: "Mystery role" },
];

function setup(props: Partial<React.ComponentProps<typeof OnboardingTemplate>> = {}) {
  const onSelect = vi.fn();
  const onSubmit = vi.fn();
  render(
    <OnboardingTemplate
      content={c}
      roles={roles}
      selected={null}
      onSelect={onSelect}
      onSubmit={onSubmit}
      submitting={false}
      {...props}
    />,
  );
  return { onSelect, onSubmit, user: userEvent.setup() };
}

describe("OnboardingTemplate", () => {
  it("lists each role with its description (and a fallback for unknown roles)", () => {
    setup();
    expect(screen.getByRole("radio", { name: /Developer/ })).toBeInTheDocument();
    expect(screen.getByText(c.roleDescriptions.pm)).toBeInTheDocument();
    expect(screen.getByText(c.fallbackDescription)).toBeInTheDocument();
  });
  it("keeps Continue disabled until a role is chosen", () => {
    setup();
    expect(screen.getByRole("button", { name: c.submit })).toBeDisabled();
  });
  it("reports the chosen role and marks it checked", async () => {
    const { onSelect, user } = setup({ selected: "pm" });
    expect(screen.getByRole("radio", { name: /Project Manager/ })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await user.click(screen.getByRole("radio", { name: /Developer/ }));
    expect(onSelect).toHaveBeenCalledWith("developer");
  });
  it("submits the choice", async () => {
    const { onSubmit, user } = setup({ selected: "developer" });
    await user.click(screen.getByRole("button", { name: c.submit }));
    expect(onSubmit).toHaveBeenCalled();
  });
  it("shows a loading line, an empty line, and a busy button", () => {
    const { unmount } = render(
      <OnboardingTemplate
        content={c}
        roles={null}
        selected={null}
        onSelect={vi.fn()}
        onSubmit={vi.fn()}
        submitting={false}
      />,
    );
    expect(screen.getByRole("status")).toHaveTextContent(c.loading);
    unmount();
    const empty = render(
      <OnboardingTemplate
        content={c}
        roles={[]}
        selected={null}
        onSelect={vi.fn()}
        onSubmit={vi.fn()}
        submitting={false}
      />,
    );
    expect(screen.getByRole("status")).toHaveTextContent(c.empty);
    empty.unmount();
    render(
      <OnboardingTemplate
        content={c}
        roles={roles}
        selected="pm"
        onSelect={vi.fn()}
        onSubmit={vi.fn()}
        submitting
      />,
    );
    expect(screen.getByRole("button", { name: new RegExp(c.submitting) })).toBeDisabled();
  });
});
