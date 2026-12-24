"use client";

import { useRouter } from "next/navigation";
import { AuthForm } from "@/components/organisms";
import { forgotInitialValues, loginInitialValues, signUpInitialValues } from "@/initial-values";
import { forgotSchema, loginSchema, signUpSchema } from "@/schemas";
import type { AuthContent, FormValues } from "@/types";
import { GoogleErrorNotice } from "./GoogleErrorNotice";
import { forgotAction, loginAction, signUpAction } from "./actions";

const forms = {
  login: { schema: loginSchema, initialValues: loginInitialValues, action: loginAction },
  "sign-up": { schema: signUpSchema, initialValues: signUpInitialValues, action: signUpAction },
  forgot: { schema: forgotSchema, initialValues: forgotInitialValues, action: forgotAction },
};

/** Binds the right schema, initial values and server action to the presentational AuthForm. */
export function AuthFormContainer({
  kind,
  content,
}: {
  kind: keyof typeof forms;
  content: AuthContent;
}) {
  const f = forms[kind];
  const router = useRouter();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
  const googleHref = apiUrl ? `${apiUrl}/auth/google` : undefined;

  async function submit(values: FormValues) {
    const res = await f.action(values);
    if (res.ok && res.redirectTo) router.push(res.redirectTo);
    return res;
  }

  return (
    <AuthForm
      content={content}
      schema={f.schema}
      initialValues={f.initialValues}
      onSubmit={submit}
      googleHref={googleHref}
      notice={<GoogleErrorNotice message={content.googleErrorMessage} />}
    />
  );
}
