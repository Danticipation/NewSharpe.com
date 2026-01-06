"use client";

import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import React, { useCallback, useEffect, useRef, forwardRef } from "react";

import { cn } from "@/lib/utils";

export interface MagicCardProps { // Added export
  children?: React.ReactNode;
  className?: string;
  gradientSize?: number;
  gradientColor?: string;
  gradientOpacity?: number;
  gradientFrom?: string;
  gradientTo?: string;
  style?: React.CSSProperties; // Added style prop
}

export const MagicCard = forwardRef<HTMLDivElement, MagicCardProps>(
  
  (
    {
      children,
      className,
      gradientSize = 200,
      gradientColor: initialGradientColor = "#262626",
      gradientOpacity = 0.8,
      gradientFrom: initialGradientFrom = "#9E7AFF",
      gradientTo: initialGradientTo = "#FE8BBB",
      style, // Destructure style prop
    }: MagicCardProps,
    ref, // This is the forwarded ref
  ) => {
    const internalCardRef = useRef<HTMLDivElement>(null); // For internal component logic

    // Helper function to check for valid hex color
    const isValidHexColor = (color: string): boolean => /^#[0-9A-F]{6}$/i.test(color) || /^#[0-9A-F]{3}$/i.test(color);

    // Validate and set colors
    const gradientColor = isValidHexColor(initialGradientColor) ? initialGradientColor : "#262626";
    const gradientFrom = isValidHexColor(initialGradientFrom) ? initialGradientFrom : "#9E7AFF";
    const gradientTo = isValidHexColor(initialGradientTo) ? initialGradientTo : "#FE8BBB";

    // Callback to assign to both internal ref and forwarded ref
    const handleCombinedRef = useCallback(
      (node: HTMLDivElement | null) => {
        // For internal ref
        (internalCardRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
        // For forwarded ref
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }
      },
      [ref], // Dependency on the forwarded ref
    );
  const mouseX = useMotionValue(-gradientSize);
  const mouseY = useMotionValue(-gradientSize);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (internalCardRef.current) { // Use internalCardRef
        const { left, top } = internalCardRef.current.getBoundingClientRect(); // Use internalCardRef
        const clientX = e.clientX;
        const clientY = e.clientY;
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
      }
    },
    [mouseX, mouseY],
  );

  const handleMouseOut = useCallback(
    (e: MouseEvent) => {
      if (!e.relatedTarget) {
        document.removeEventListener("mousemove", handleMouseMove);
        mouseX.set(-gradientSize);
        mouseY.set(-gradientSize);
      }
    },
    [handleMouseMove, mouseX, gradientSize, mouseY],
  );

  const handleMouseEnter = useCallback(() => {
    document.addEventListener("mousemove", handleMouseMove);
    mouseX.set(-gradientSize);
    mouseY.set(-gradientSize);
  }, [handleMouseMove, mouseX, gradientSize, mouseY]);

  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [handleMouseEnter, handleMouseMove, handleMouseOut]);

  useEffect(() => {
    mouseX.set(-gradientSize);
    mouseY.set(-gradientSize);
  }, [gradientSize, mouseX, mouseY]);

  return (
    <div
      ref={handleCombinedRef} // Use the combined ref handler
      className={cn("group relative rounded-[inherit]", className)}
      style={style} // Apply style prop
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-border duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
          radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px,
          ${gradientFrom}, 
          ${gradientTo}, 
          var(--border) 100%
          )
          `,
        }}
      />
      <div className="absolute inset-px rounded-[inherit] bg-background" />
      <motion.div
        className="pointer-events-none absolute inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${gradientColor}, transparent 100%)
          `,
          opacity: gradientOpacity,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}); // Close the forwardRef
