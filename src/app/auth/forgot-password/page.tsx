"use client";

import { AuthCenteredLayout } from "../components/auth-shell";
import { ForgotPasswordForm } from "../components/forgot-password/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthCenteredLayout>
      <ForgotPasswordForm />
    </AuthCenteredLayout>
  );
}
