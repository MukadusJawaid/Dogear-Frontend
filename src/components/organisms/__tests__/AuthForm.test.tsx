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

const fill = async (user: ReturnType<typeof userEvent.setup>, password = "Longenough1!") => {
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
        password: "Longenough1!",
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

  it("shows API field errors next to the matching field", async () => {
    const { user } = setup(
      vi.fn().mockResolvedValue({
        ok: false,
        error: "invalid",
        fieldErrors: { email: "Email already looks wrong" },
      }),
    );
    await fill(user);
    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(await screen.findByText("Email already looks wrong")).toBeInTheDocument();
  });

  it("shows the API's own message for a refused request", async () => {
    const { user } = setup(
      vi.fn().mockResolvedValue({
        ok: false,
        error: "conflict",
        message: "Unable to create an account with those details",
      }),
    );
    await fill(user);
    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Unable to create an account with those details",
    );
  });

  it("shows the rate-limit message on 429", async () => {
    const { user } = setup(vi.fn().mockResolvedValue({ ok: false, error: "rate_limited" }));
    await fill(user);
    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(signUpContent.rateLimitedMessage);
  });

  it("shows an error instead of an unhandled rejection when the action throws", async () => {
    const { user } = setup(vi.fn().mockRejectedValue(new Error("network down")));
    await fill(user);
    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(signUpContent.errorMessage);
    expect(toast.success).not.toHaveBeenCalled();
  });

  it("rates the password as it is typed and ticks the checklist", async () => {
    const { user } = setup();
    const password = screen.getByLabelText("Password");
    const segments = () => document.querySelectorAll(".h-1.rounded-full");
    const lit = () =>
      [...segments()].filter((el) => !el.className.includes("bg-line-strong")).length;
    expect(lit()).toBe(0);
    await user.type(password, "abc");
    expect(lit()).toBe(1);
    expect(screen.getByText("Weak")).toBeInTheDocument();
    await user.clear(password);
    await user.type(password, "Longen1!");
    expect(screen.getByText("Good")).toBeInTheDocument();
    await user.clear(password);
    await user.type(password, "Longenough1!Longer");
    expect(screen.getByText("Strong")).toBeInTheDocument();
  });

  it("suggests a strong password, shows it, and tells the user to save it", async () => {
    const { user } = setup();
    await user.click(screen.getByRole("button", { name: /suggest a strong password/i }));
    const field = screen.getByLabelText("Password") as HTMLInputElement;
    expect(field).toHaveAttribute("type", "text");
    expect(field.value).toHaveLength(16);
    expect(screen.getByText("Strong")).toBeInTheDocument();
    expect(toast.success).toHaveBeenCalledWith(signUpContent.passwordHelp?.suggested);
  });

  it("rejects a weak password with a clear message and does not submit", async () => {
    const { onSubmit, user } = setup();
    await fill(user, "alllowercase12");
    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(await screen.findByText(/upper and lower case/i)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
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

  it("links Continue with Google to the API, and hides it without an API URL", () => {
    const { unmount } = render(
      <AuthForm
        content={signUpContent}
        schema={signUpSchema}
        initialValues={signUpInitialValues}
        onSubmit={vi.fn()}
        googleHref="http://api.test/v1/auth/google"
      />,
    );
    expect(screen.getByRole("link", { name: /continue with google/i })).toHaveAttribute(
      "href",
      "http://api.test/v1/auth/google",
    );
    unmount();
    setup();
    expect(screen.queryByRole("link", { name: /continue with google/i })).not.toBeInTheDocument();
  });
});
