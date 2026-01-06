"use client";

import React, { memo } from "react";

interface AuroraTextProps {
  children?: React.ReactNode; // Made children optional
  text?: string; // Added optional text prop
  className?: string;
  colors?: string[];
  speed?: number;
}

export const AuroraText = memo(
  ({
    children,
    text, // Destructure text
    className = "",
    colors = ["#FF0080", "#7928CA", "#0070F3", "#38bdf8"],
    speed = 1,
  }: AuroraTextProps) => {
    const contentToDisplay = text ?? children;
    const gradientStyle = {
      backgroundImage: `linear-gradient(135deg, ${colors.join(", ")}, ${
        colors[0]
      })`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      animationDuration: `${10 / speed}s`,
    };

    return (
      <>
        <style>
          {`
            @keyframes aurora {
              0% {
                background-position: 0% 50%;
                transform: rotate(-5deg) scale(0.9);
              }
              25% {
                background-position: 50% 100%;
                transform: rotate(5deg) scale(1.1);
              }
              50% {
                background-position: 100% 50%;
                transform: rotate(-3deg) scale(0.95);
              }
              75% {
                background-position: 50% 0%;
                transform: rotate(3deg) scale(1.05);
              }
              100% {
                background-position: 0% 50%;
                transform: rotate(-5deg) scale(0.9);
              }
            }
            .animate-aurora {
              animation-name: aurora;
              animation-timing-function: ease-in-out;
              animation-iteration-count: infinite;
              animation-direction: alternate;
            }
          `}
        </style>
        <span className={`relative inline-block ${className}`}>
          <span className="sr-only">{contentToDisplay}</span>
          <span
          className="relative animate-aurora bg-[length:200%_auto] bg-clip-text text-transparent"
          style={gradientStyle}
          aria-hidden="true"
        >
          {contentToDisplay}
        </span>
        </span>
      </>
    );
  },
);

AuroraText.displayName = "AuroraText";
