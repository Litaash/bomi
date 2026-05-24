"use client";

import { useEffect, useState } from "react";
import { UsersRoundIcon } from "lucide-react";

import { EntranceReveal } from "@/components/entrance-reveal";
import { WaitlistForm } from "@/components/waitlist-form";
import {
  type WaitlistCountEvent,
  waitlistCountEventName,
} from "@/lib/waitlist-events";

type WaitlistSignupCardProps = {
  initialCount: number;
};

export function WaitlistSignupCard({ initialCount }: WaitlistSignupCardProps) {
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
        <WaitlistForm initialCount={displayCount} />
      </div>
    </EntranceReveal>
  );
}
