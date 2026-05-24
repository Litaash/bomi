"use client";

import { useEffect, useState } from "react";
import { CheckCircle2Icon, UsersRoundIcon } from "lucide-react";

import { EntranceReveal } from "@/components/entrance-reveal";
import { WaitlistForm } from "@/components/waitlist-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { fireWaitlistConfetti } from "@/lib/confetti";
import {
  type WaitlistCountEvent,
  waitlistCountEventName,
} from "@/lib/waitlist-events";

type WaitlistSignupCardProps = {
  initialCount: number;
};

export function WaitlistSignupCard({ initialCount }: WaitlistSignupCardProps) {
  const [displayCount, setDisplayCount] = useState(initialCount);
  const [formKey, setFormKey] = useState(0);
  const [signupResult, setSignupResult] = useState<{
    count: number;
    message: string;
  } | null>(null);
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);

  useEffect(() => {
    function handleWaitlistCountChange(event: Event) {
      setDisplayCount((event as WaitlistCountEvent).detail.count);
    }

    window.addEventListener(
      waitlistCountEventName,
      handleWaitlistCountChange,
    );

    return () => {
      window.removeEventListener(
        waitlistCountEventName,
        handleWaitlistCountChange,
      );
    };
  }, []);

  function handleSuccess(result: { count: number; message: string }) {
    setDisplayCount(result.count);
    setSignupResult(result);
    setSuccessDialogOpen(true);
    void fireWaitlistConfetti();
  }

  function handleSuccessDialogOpenChange(open: boolean) {
    setSuccessDialogOpen(open);

    if (!open && signupResult) {
      setSignupResult(null);
      setFormKey((currentKey) => currentKey + 1);
    }
  }

  return (
    <>
      <EntranceReveal
        className="flex w-full max-w-2xl min-w-0 flex-col items-start gap-4 rounded-lg border bg-card p-4 shadow-sm sm:p-5"
        delay={340}
      >
        <div
          aria-live="polite"
          className="flex items-start justify-start gap-3 text-sm font-medium"
        >
          <UsersRoundIcon className="size-4 min-w-4 shrink-0 text-primary" />
          <span>{displayCount} teachers already joined</span>
        </div>
        <div className="w-full">
          <WaitlistForm
            initialCount={displayCount}
            key={formKey}
            onSuccess={handleSuccess}
          />
        </div>
      </EntranceReveal>

      <Dialog
        onOpenChange={handleSuccessDialogOpenChange}
        open={successDialogOpen}
      >
        <DialogContent
          className="max-w-[calc(100%-2rem)] p-5 sm:max-w-md sm:p-6"
          initialFocus={false}
        >
          <DialogHeader className="gap-3 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-lg bg-secondary text-primary">
              <CheckCircle2Icon className="size-6 shrink-0" />
            </div>
            <DialogTitle className="text-2xl leading-tight">
              You&apos;re in!
            </DialogTitle>
            <DialogDescription className="mx-auto max-w-sm leading-6">
              Welcome to the QuizCraft AI waitlist.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3 rounded-lg border bg-secondary/40 p-4 text-center">
            <p className="text-sm font-medium">
              {signupResult?.message ?? "Thanks! You're on the waitlist."}
            </p>
            <p className="text-sm leading-6 text-muted-foreground">
              You joined a group of {displayCount} teachers testing faster quiz
              prep.
            </p>
          </div>
          <div className="flex justify-center">
            <DialogClose
              render={
                <Button className="h-12 w-full px-7 text-base sm:w-auto sm:min-w-44" />
              }
            >
              Back to page
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
