"use client";

import {
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
  useEffect,
  useState,
} from "react";

import { cn } from "@/lib/utils";

type EntranceRevealProps = Omit<
  HTMLAttributes<HTMLElement>,
  "children" | "className" | "style"
> & {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
  variant?: "rise" | "pop";
};

export function EntranceReveal({
  as: Component = "div",
  children,
  className,
  delay = 0,
  style,
  variant = "rise",
  ...props
}: EntranceRevealProps) {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => setEntered(true));

    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <Component
      className={cn(
        "[overflow-anchor:none] will-change-[opacity,transform,filter] motion-safe:transition-[opacity,transform,filter] motion-safe:duration-500 motion-safe:ease-out motion-reduce:opacity-100 motion-reduce:blur-0 motion-reduce:translate-y-0 motion-reduce:scale-100",
        entered
          ? "translate-y-0 scale-100 opacity-100 blur-0"
          : variant === "pop"
            ? "translate-y-4 scale-95 opacity-0 blur-md"
            : "translate-y-5 opacity-0 blur-md",
        className,
      )}
      style={{
        ...style,
        transitionDelay: entered ? `${delay}ms` : "0ms",
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
