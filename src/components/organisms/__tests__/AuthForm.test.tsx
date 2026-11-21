import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthForm } from "@/components/organisms/AuthForm";
import { signUpContent } from "@/data";
import { signUpInitialValues } from "@/initial-values";
import { signUpSchema } from "@/schemas";

const toast = vi.hoisted(() => ({ success: vi.fn(), error: vi.fn() }));
vi.mock("sonner", () => ({ toast }));

function setup(onSubmit = vi.fn().mockResolvedValue({ ok: true })) {
  render(
    <AuthForm
      content={signUpContent}
      schema={signUpSchema}
      initialValues={signUpInitialValues}
      onSubmit={onSubmit}
    />,
  );
  return { onSubmit, user: userEvent.setup() };
}

const fill = async (user: ReturnType<typeof userEvent.setup>, password = "longenough1") => {
  await user.type(screen.getByLabelText("Your name"), "Ayla");
  await user.type(screen.getByLabelText("Email"), "ayla@example.com");
  await user.type(screen.getByLabelText("Password"), password);
};

describe("AuthForm", () => {
  beforeEach(() => vi.clearAllMocks());

  it("shows validation errors and does not submit an empty form", async () => {
    const { onSubmit, user } = setup();
    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(await screen.findByText("Please tell us your name")).toBeInTheDocument();
    expect(screen.getByText("Enter a valid email")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("rejects a 7-character password", async () => {
    const { onSubmit, user } = setup();
    await fill(user, "1234567");
    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(await screen.findByText("Use at least 8 characters")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits valid values and confirms with a success toast", async () => {
    const { onSubmit, user } = setup();
    await fill(user);
    await user.click(screen.getByRole("button", { name: /create account/i }));
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        name: "Ayla",
        email: "ayla@example.com",
        password: "longenough1",
      }),
    );
    expect(toast.success).toHaveBeenCalledWith(signUpContent.successMessage);
  });

  it("shows an error (not success) when the action reports it is not connected", async () => {
    const { user } = setup(vi.fn().mockResolvedValue({ ok: false, error: "not_connected" }));
    await fill(user);
    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(signUpContent.errorMessage);
    expect(toast.success).not.toHaveBeenCalled();
    expect(toast.error).toHaveBeenCalledWith(signUpContent.errorMessage);
  });

  it("shows an error instead of an unhandled rejection when the action throws", async () => {
    const { user } = setup(vi.fn().mockRejectedValue(new Error("network down")));
    await fill(user);
    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(signUpContent.errorMessage);
    expect(toast.success).not.toHaveBeenCalled();
  });

  it("fills the strength meter as the password grows", async () => {
    const { user } = setup();
    const lit = () => document.querySelectorAll(".bg-amber.h-1").length;
    expect(lit()).toBe(0);
    await user.type(screen.getByLabelText("Password"), "123456789");
    expect(lit()).toBe(3);
  });

  it("toggles password visibility", async () => {
    const { user } = setup();
    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("type", "password");
    await user.click(screen.getByRole("button", { name: "Show" }));
    expect(input).toHaveAttribute("type", "text");
  });

  it("uses new-password autocomplete on sign-up", () => {
    setup();
    expect(screen.getByLabelText("Password")).toHaveAttribute("autocomplete", "new-password");
  });
});
