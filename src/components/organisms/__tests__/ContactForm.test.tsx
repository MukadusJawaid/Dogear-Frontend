import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/organisms/ContactForm";
import { contactContent } from "@/data";
import { contactInitialValues } from "@/initial-values";
import { contactSchema } from "@/schemas";

const toast = vi.hoisted(() => ({ success: vi.fn(), error: vi.fn() }));
vi.mock("sonner", () => ({ toast }));

function setup(onSubmit = vi.fn().mockResolvedValue({ ok: true })) {
  render(
    <ContactForm
      content={contactContent.form}
      schema={contactSchema}
      defaultValues={contactInitialValues}
      onSubmit={onSubmit}
    />,
  );
  return { onSubmit, user: userEvent.setup() };
}

const fill = async (user: ReturnType<typeof userEvent.setup>, message = "Something is broken.") => {
  await user.type(screen.getByLabelText("Your name"), "Ayla");
  await user.type(screen.getByLabelText("Email"), "ayla@example.com");
  await user.type(screen.getByLabelText("Message"), message);
};

describe("ContactForm", () => {
  beforeEach(() => vi.clearAllMocks());

  it("does not submit an empty form and shows field errors", async () => {
    const { onSubmit, user } = setup();
    await user.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByText("Please tell us your name")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("rejects a too-short message", async () => {
    const { onSubmit, user } = setup();
    await fill(user, "too short");
    await user.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByText("A few more words, please")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("shows the success message after a successful send", async () => {
    const { onSubmit, user } = setup();
    await fill(user);
    await user.click(screen.getByRole("button", { name: /send message/i }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(await screen.findByRole("status")).toHaveTextContent(contactContent.form.successMessage);
  });

  it("shows an error and keeps the form when the action is not connected", async () => {
    const { user } = setup(vi.fn().mockResolvedValue({ ok: false, error: "not_connected" }));
    await fill(user);
    await user.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(contactContent.form.errorMessage);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Your name")).toBeInTheDocument();
  });

  it("shows an error when the action throws", async () => {
    const { user } = setup(vi.fn().mockRejectedValue(new Error("boom")));
    await fill(user);
    await user.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(contactContent.form.errorMessage);
  });
});
