import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Accordion } from "radix-ui";
import { describe, expect, it } from "vitest";
import { FaqEntry } from "@/components/molecules/FaqEntry";

const item = { question: "Can I cancel any time?", answer: "Yes, any time." };
const setup = (open = false) => {
  render(
    <Accordion.Root type="single" collapsible defaultValue={open ? item.question : undefined}>
      <FaqEntry index={0} {...item} />
    </Accordion.Root>,
  );
  return userEvent.setup();
};

describe("FaqEntry", () => {
  it("is closed by default and shows the zero-padded number", () => {
    setup();
    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /cancel any time/i })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.queryByText(item.answer)).not.toBeInTheDocument();
  });

  it("opens and closes the answer on click", async () => {
    const user = setup();
    const trigger = screen.getByRole("button", { name: /cancel any time/i });
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(await screen.findByText(item.answer)).toBeInTheDocument();
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
