"use client";

import { useEffect, useState } from "react";
import { ArrowRightIcon, CheckCircle2Icon, UsersRoundIcon } from "lucide-react";

import { WaitlistForm } from "@/components/waitlist-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  type WaitlistCountEvent,
  waitlistCountEventName,
} from "@/lib/waitlist-events";
import { fireWaitlistConfetti } from "@/lib/confetti";

type WaitlistDialogProps = {
  compactOnMobile?: boolean;
  initialCount: number;
};

export function WaitlistDialog({
  compactOnMobile = false,
  initialCount,
}: WaitlistDialogProps) {
  const [signupResult, setSignupResult] = useState<{
    count: number;
    message: string;
  } | null>(null);
  const [displayCount, setDisplayCount] = useState(initialCount);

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

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) {
          setSignupResult(null);
        }
      }}
    >
      <DialogTrigger
        render={
          <Button
            className={
              compactOnMobile ? "h-9 px-3 sm:h-10 sm:px-4" : "h-10 px-4"
            }
            size="lg"
          >
            <span>{compactOnMobile ? "Join" : "Join Waitlist"}</span>
            {compactOnMobile && (
              <span className="hidden sm:inline"> Waitlist</span>
            )}
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        }
      />
      <DialogContent
        className="top-16 max-h-[calc(100svh-5rem)] max-w-[calc(100%-2rem)] -translate-y-0 overflow-y-auto p-5 sm:top-1/2 sm:max-h-[calc(100vh-4rem)] sm:max-w-lg sm:-translate-y-1/2 sm:p-6"
        initialFocus={false}
      >
        <DialogHeader className="gap-3 text-left">
          <div className="mx-auto flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
            {signupResult ? (
              <CheckCircle2Icon className="size-5 shrink-0" />
            ) : (
              <UsersRoundIcon className="size-5 shrink-0" />
            )}
          </div>
          <DialogTitle className="text-xl leading-tight">
            {signupResult ? "You're in!" : "Join the QuizCraft AI waitlist"}
          </DialogTitle>
          {!signupResult && (
            <DialogDescription className="mx-auto max-w-sm leading-6">
              Get early access when the teacher beta opens.
            </DialogDescription>
          )}
        </DialogHeader>
        {signupResult ? (
          <div className="flex flex-col gap-3 rounded-lg border bg-secondary/40 p-4 text-center">
            <p className="text-sm font-medium">{signupResult.message}</p>
            <p className="text-sm leading-6 text-muted-foreground">
              You joined a group of {displayCount} teachers testing
              faster quiz prep.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-start gap-3 text-sm font-medium">
              <UsersRoundIcon className="size-4 min-w-4 shrink-0 text-primary" />
              <span>{displayCount} teachers already joined</span>
            </div>
            <WaitlistForm
              initialCount={displayCount}
              onSuccess={(result) => {
                setDisplayCount(result.count);
                setSignupResult(result);
                void fireWaitlistConfetti();
              }}
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
