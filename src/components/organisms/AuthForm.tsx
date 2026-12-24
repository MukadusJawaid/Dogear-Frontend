"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { Button } from "@/components/atoms";
import { AuthField, PasswordHelp } from "@/components/molecules";
import { generatePassword } from "@/lib/password";
import type { AuthContent, FormResult, FormValues } from "@/types";

type Values = FormValues;
type Props = {
  content: AuthContent;
  schema: z.ZodType<Values, Values>;
  initialValues: Values;
  onSubmit: (values: Values) => Promise<FormResult>;
  /** Where "Continue with Google" goes (the API starts the OAuth redirect). */
  googleHref?: string;
  /** Optional slot above the fields, e.g. an error carried in the URL. */
  notice?: ReactNode;
};

export function AuthForm({ content, schema, initialValues, onSubmit, googleHref, notice }: Props) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    setValue,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: initialValues });

  // Free hosting sleeps when idle: after a few seconds of waiting, explain why.
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (!isSubmitting) return;
    const timer = setTimeout(() => setSlow(true), 4000);
    return () => {
      clearTimeout(timer);
      setSlow(false);
    };
  }, [isSubmitting]);

  const password = useWatch({ control, name: "password" }) ?? "";
  // Bumped when a suggested password is filled in, so the field shows it instead of dots.
  const [reveal, setReveal] = useState(0);

  function suggestPassword() {
    setValue("password", generatePassword(), { shouldDirty: true, shouldValidate: true });
    setReveal((n) => n + 1);
    if (content.passwordHelp) toast.success(content.passwordHelp.suggested);
  }

  async function submit(values: Values) {
    clearErrors("root");
    try {
      const res = await onSubmit(values);
      if (res.ok) {
        toast.success(content.successMessage);
        reset(initialValues);
        return;
      }
      if (res.error === "invalid" && res.fieldErrors && Object.keys(res.fieldErrors).length) {
        for (const [name, message] of Object.entries(res.fieldErrors)) {
          setError(name, { message });
        }
        return;
      }
      const message =
        res.error === "rate_limited"
          ? content.rateLimitedMessage
          : (res.message ?? content.errorMessage);
      setError("root", { message });
      toast.error(message);
      return;
    } catch {
      // network / server failure: fall through to the shared error message below
    }
    setError("root", { message: content.errorMessage });
    toast.error(content.errorMessage);
  }

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-4">
      {notice}
      {content.fields.map((f) => (
        <AuthField
          key={f.name}
          {...f}
          registration={register(f.name)}
          error={errors[f.name]?.message as string | undefined}
          revealToken={f.type === "password" ? reveal : 0}
        />
      ))}
      {content.passwordHelp && (
        <PasswordHelp
          password={password}
          help={content.passwordHelp}
          emptyHint={content.strengthHint}
          onSuggest={suggestPassword}
        />
      )}
      {errors.root?.message && (
        <p role="alert" className="text-amber text-body-sm">
          {errors.root.message}
        </p>
      )}
      {isSubmitting && slow && (
        <p role="status" className="text-ink-muted text-caption">
          {content.wakingMessage}
        </p>
      )}
      <Button
        type="submit"
        loading={isSubmitting}
        loadingText={content.submittingLabel}
        size="lg"
        className="h-[50px] w-full"
      >
        {content.submitLabel}
        {!content.secondary && <ArrowRight aria-hidden className="size-4" />}
      </Button>
      {content.divider && (
        <div className="text-ink-muted text-caption flex items-center gap-4">
          <span className="bg-line h-px flex-1" />
          {content.divider}
          <span className="bg-line h-px flex-1" />
        </div>
      )}
      {content.googleLabel && googleHref && (
        // Plain anchor on purpose: a full-page navigation to the API, not a client route.
        <a
          href={googleHref}
          className="border-line-strong text-ink hover:border-amber text-body-sm flex h-[50px] w-full items-center justify-center gap-3 rounded-full border font-bold transition-colors"
        >
          <span className="grid size-5 place-items-center rounded-full bg-white text-[11px] font-bold text-black">
            G
          </span>
          {content.googleLabel}
        </a>
      )}
      {content.secondary && (
        <Link
          href={content.secondary.href}
          className="border-line-strong text-ink hover:border-amber text-body-sm flex h-[50px] w-full items-center justify-center rounded-full border font-bold transition-colors"
        >
          {content.secondary.label}
        </Link>
      )}
    </form>
  );
}
