"use client";

import { FormEvent, useId, useState } from "react";
import { MailIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { emitWaitlistCountChange } from "@/lib/waitlist-events";

type SubmitState =
  | { status: "idle"; message: string }
  | { status: "submitting"; message: string }
  | { status: "success"; message: string; count: number }
  | { status: "error"; message: string };

type WaitlistFormProps = {
  id?: string;
  initialCount: number;
  onSuccess?: (result: { count: number; message: string }) => void;
};

export function WaitlistForm({
  id,
  initialCount,
  onSuccess,
}: WaitlistFormProps) {
  const emailId = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmitState>({
    status: "idle",
    message: "No spam. Just the beta invite when it is ready.",
  });

  const isInvalid = state.status === "error";
  const isSubmitting = state.status === "submitting";
  const displayedCount =
    state.status === "success" ? state.count : initialCount;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setState({ status: "error", message: "Enter your email to join." });
      return;
    }

    setState({
      status: "submitting",
      message: "Adding you to the waitlist...",
    });

    try {
      const response = await fetch("/api/waitlist", {
        body: JSON.stringify({ email: trimmedEmail }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const data = (await response.json()) as {
        alreadyJoined?: boolean;
        count?: number;
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? "Could not join the waitlist.");
      }

      const alreadyJoined = data.alreadyJoined ?? false;
      const successMessage =
        data.message ??
        (alreadyJoined
          ? "This email is already on the waitlist."
          : "Thanks! You're on the waitlist.");
      const nextCount = data.count ?? displayedCount + 1;

      if (!alreadyJoined) {
        setEmail("");
      }
      setState({
        status: "success",
        message: successMessage,
        count: nextCount,
      });
      emitWaitlistCountChange(nextCount);

      if (!alreadyJoined) {
        onSuccess?.({ count: nextCount, message: successMessage });
      }
    } catch (error) {
      setState({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Try again in a moment.",
      });
    }
  }

  return (
    <div id={id} className="flex scroll-mt-6 flex-col gap-3">
      <form className="w-full" onSubmit={handleSubmit}>
        <FieldGroup>
          <Field data-invalid={isInvalid}>
            <FieldLabel className="sr-only" htmlFor={emailId}>
              Email address
            </FieldLabel>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <MailIcon className="pointer-events-none absolute left-3 top-1/2 size-4 min-w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  aria-describedby={`${emailId}-description`}
                  aria-invalid={isInvalid}
                  autoComplete="email"
                  className="h-12 pl-10 text-base md:text-base"
                  disabled={isSubmitting}
                  id={emailId}
                  inputMode="email"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="teacher@school.edu"
                  type="email"
                  value={email}
                />
              </div>
              <Button
                className="h-12 px-5 text-base"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? (
                  <>
                    <Spinner data-icon="inline-start" />
                    Joining...
                  </>
                ) : (
                  "Join Waitlist"
                )}
              </Button>
            </div>
            {state.status === "error" ? (
              <FieldError>{state.message}</FieldError>
            ) : (
              <FieldDescription
                className={
                  state.status === "success"
                    ? "text-left font-medium text-primary"
                    : "text-left"
                }
                id={`${emailId}-description`}
              >
                {state.message}
              </FieldDescription>
            )}
          </Field>
        </FieldGroup>
      </form>
      <p className="sr-only" aria-live="polite">
        {displayedCount} teachers already joined
      </p>
    </div>
  );
}
