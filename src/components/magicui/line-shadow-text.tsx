import React from "react";
import { cn } from "@/lib/utils";
import { motion, MotionProps } from "motion/react";

interface LineShadowTextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, keyof MotionProps>,
    MotionProps {
  children?: React.ReactNode; // Made children optional
  text?: string; // Added optional text prop
  shadowColor?: string;
  as?: React.ElementType;
}

export function LineShadowText({
  children,
  text, // Destructure text
  shadowColor = "black",
  className,
  as: Component = "span",
  ...props
}: LineShadowTextProps) {
  const MotionComponent = motion.create(Component);
  // Prioritize text prop, then children if it's a string
  const content = typeof text === "string" ? text : typeof children === "string" ? children : null;

  return (
    <MotionComponent
      style={{ "--shadow-color": shadowColor } as React.CSSProperties}
      className={cn(
        "relative z-0 inline-flex",
        "after:absolute after:left-[0.04em] after:top-[0.04em] after:content-[attr(data-text)]",
        "after:bg-[linear-gradient(45deg,transparent_45%,var(--shadow-color)_45%,var(--shadow-color)_55%,transparent_0)]",
        "after:-z-10 after:bg-[length:0.06em_0.06em] after:bg-clip-text after:text-transparent",
        "after:animate-line-shadow",
        className,
      )}
      data-text={content ?? ""}
      {...props}
    >
      {content}
    </MotionComponent>
  );
}
