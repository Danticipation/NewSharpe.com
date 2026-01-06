 "use client";

import { cn } from "@/lib/utils";
import React, { useState, useEffect } from "react";

// Define default squares array outside component for stable reference
const DEFAULT_INITIAL_SQUARES: [number, number] = [24, 24];

interface InteractiveGridPatternProps extends React.SVGProps<SVGSVGElement> {
  width?: number;
  height?: number;
  /** If numSquares is provided, it overrides squares, creating a square grid of numSquares x numSquares. */
  numSquares?: number;
  /** Defines the number of horizontal and vertical squares. Used if numSquares is not provided. */
  squares?: [number, number]; // [horizontal, vertical]
  /** Max opacity for grid lines/squares, e.g., 0.05 for 5%. Applied to stroke. */
  maxOpacity?: number;
  /** Duration for the animation in seconds, e.g., 3 for 3s. */
  animationDuration?: number;
  /** Whether to apply the background animation. Defaults to true. */
  animated?: boolean;
  className?: string;
  /** ClassName for individual square rects */
  squaresClassName?: string;
}

export function InteractiveGridPattern({
  width = 40,
  height = 40,
  numSquares,
  squares: initialSquares = DEFAULT_INITIAL_SQUARES,
  maxOpacity = 0.05, // Default to a low opacity for a subtle effect
  animationDuration = 30, // Default animation duration
  animated = true, // Set to true by default
  className,
  squaresClassName,
  style, // Destructure style from props
  ...props
}: InteractiveGridPatternProps) {
  const [[horizontal, vertical], setGridDimensions] = useState<[number, number]>(
    numSquares ? [numSquares, numSquares] : initialSquares,
  );

  useEffect(() => {
    if (numSquares) {
      setGridDimensions([numSquares, numSquares]);
    } else {
      setGridDimensions(initialSquares);
    }
  }, [numSquares, initialSquares]);

  const [hoveredSquare, setHoveredSquare] = useState<number | null>(null);

  // Base color for stroke (e.g., Tailwind's gray-400: #9ca3af or rgb(156, 163, 175))
  const baseStrokeColorRgb = "156, 163, 175";
  // Base color for hover fill (e.g., Tailwind's gray-300: #d1d5db or rgb(209, 213, 219))
  const hoverFillColorRgb = "209, 213, 219";

  const strokeColorWithOpacity = `rgba(${baseStrokeColorRgb}, ${maxOpacity})`;
  const hoverFillOpacity = Math.min(1, maxOpacity + 0.1); // Ensure opacity doesn't exceed 1
  const hoverFillColorWithOpacity = `rgba(${hoverFillColorRgb}, ${hoverFillOpacity})`;

  return (
    <>
      <svg
        width={width * horizontal}
        height={height * vertical}
        className={cn(
          "pointer-events-none", // Added to prevent SVG from capturing mouse events meant for elements behind/above it, unless squares themselves handle it
          className,
        )}
        style={{
          animation: animated
            ? `grid-animation ${animationDuration}s linear infinite alternate` // Added alternate
            : "none",
          ...style, // Spread consumer's style prop
        }}
        {...props}
      >
        {Array.from({ length: horizontal * vertical }).map((_, index) => {
          const x = (index % horizontal) * width;
          const y = Math.floor(index / horizontal) * height;
          return (
            <rect
              key={index}
              x={x}
              y={y}
              width={width}
              height={height}
              stroke={strokeColorWithOpacity}
              fill={
                hoveredSquare === index
                  ? hoverFillColorWithOpacity
                  : "transparent"
              }
              className={cn(
                "pointer-events-auto", // Allow individual squares to be interactive
                "transition-colors duration-300 ease-in-out", // Simplified transition for fill
                squaresClassName,
              )}
              onMouseEnter={() => setHoveredSquare(index)}
              onMouseLeave={() => setHoveredSquare(null)}
            />
          );
        })}
      </svg>
      {/* Conditionally render style tag only if animated to avoid empty style tags */}
      {animated && (
        <style>{`
          @keyframes grid-animation {
            0% {
              transform: translateY(-5%);
            }
            100% {
              transform: translateY(5%);
            }
          }
        `}</style>
      )}
    </>
  );
}
