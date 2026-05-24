type ConfettiModule = typeof import("canvas-confetti");

let confettiPromise: Promise<ConfettiModule> | null = null;

export async function fireWaitlistConfetti() {
  if (typeof window === "undefined") {
    return;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  try {
    confettiPromise ??= import("canvas-confetti");
    const { default: confetti } = await confettiPromise;

    await confetti({
      colors: ["#007f78", "#3fb7ad", "#f2b84b", "#1f2937"],
      origin: { y: 0.72 },
      particleCount: 70,
      scalar: 0.9,
      spread: 72,
      startVelocity: 38,
    });

    window.setTimeout(() => {
      void confetti({
        colors: ["#007f78", "#3fb7ad", "#f2b84b"],
        origin: { x: 0.72, y: 0.68 },
        particleCount: 36,
        scalar: 0.85,
        spread: 54,
        startVelocity: 30,
      });
    }, 140);
  } catch {
    // Confetti is decorative, so signup success should never depend on it.
  }
}
