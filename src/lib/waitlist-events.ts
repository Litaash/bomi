export const waitlistCountEventName = "waitlist-count-change";

export type WaitlistCountEvent = CustomEvent<{ count: number }>;

export function emitWaitlistCountChange(count: number) {
  window.dispatchEvent(
    new CustomEvent(waitlistCountEventName, { detail: { count } }),
  );
}
