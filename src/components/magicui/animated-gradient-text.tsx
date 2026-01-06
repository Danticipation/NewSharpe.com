import { cn } from "@/lib/utils";
import React, { ComponentPropsWithoutRef } from "react";

export interface AnimatedGradientTextProps
  extends ComponentPropsWithoutRef<"span"> { // Changed from div to span for inline context
  children?: React.ReactNode; // Made children optional
  text?: string; // Added optional text prop
  speed?: number;
  colorFrom?: string;
  colorTo?: string;
}

const DEFAULT_COLOR_FROM = "#ffaa40";
const DEFAULT_COLOR_TO = "#9c40ff";

function isValidHexColor(color: string): boolean {
  return /^#([0-9A-Fa-f]{3}){1,2}$/.test(color);
}

export function AnimatedGradientText({
  children,
  text, // Destructure text
  className,
  speed = 1,
  colorFrom: initialColorFrom = DEFAULT_COLOR_FROM,
  colorTo: initialColorTo = DEFAULT_COLOR_TO,
  ...props
}: AnimatedGradientTextProps) {
  const finalColorFrom = isValidHexColor(initialColorFrom)
    ? initialColorFrom
    : DEFAULT_COLOR_FROM;
  const finalColorTo = isValidHexColor(initialColorTo)
    ? initialColorTo
    : DEFAULT_COLOR_TO;

  const cssProperties = {
    "--bg-size": `${speed * 300}%`,
    "--color-from": finalColorFrom,
    "--color-to": finalColorTo,
  } as React.CSSProperties;

  const gradientEffectClasses = `animate-gradient bg-gradient-to-r from-[var(--color-from)] via-[var(--color-to)] to-[var(--color-from)] bg-[length:var(--bg-size)_100%] bg-clip-text text-transparent`;

  // If text prop is provided, it takes precedence for the content of the fallback span.
  // If text is not provided, and children is a single element, clone it.
  // Otherwise, use children (which might be a string, array, or fragment) for the fallback span.

  if (typeof text !== 'string' && React.isValidElement(children) && React.Children.count(children) === 1) {
    const childElement = children as React.ReactElement<React.HTMLAttributes<HTMLElement>>;
    
    // Prepare new props for the cloned element
    // Start with the child's original props
    const newChildProps: React.HTMLAttributes<HTMLElement> & Record<string, unknown> = { ...childElement.props };

    // Add/override with props from AnimatedGradientText (like id, data-*, event handlers from `...props`)
    // `props` here is the rest parameter from the function signature.
    // It contains attributes like `style`, `id`, `onClick`, etc.,
    // but NOT `children` or `className` which were already destructured from the main function arguments.
    const { style: agtStyleFromRestProps, ...otherRestProps } = props;

    for (const key in otherRestProps) {
      if (Object.prototype.hasOwnProperty.call(otherRestProps, key)) {
        (newChildProps as Record<string, unknown>)[key] = (otherRestProps as Record<string, unknown>)[key];
      }
    }
    
    // Merge styles: child's original + AnimatedGradientText's style prop (from ...props) + our gradient CSS vars
    newChildProps.style = {
      ...(childElement.props.style || {}),      // Child's original style
      ...(agtStyleFromRestProps || {}),         // Style from <AnimatedGradientText style={...}> (via ...props)
      ...cssProperties,                         // Our CSS variables for gradient
    };

    // Merge classNames: child's original + gradient effect classes + layout class + AnimatedGradientText's className prop (from main function args)
    newChildProps.className = cn(
      childElement.props.className,             // Child's original className
      gradientEffectClasses,                    // Gradient effect classes
      'inline-block',                           // Layout class
      className,                                // className from <AnimatedGradientText className="..."> (main function arg)
    );

    return React.cloneElement(childElement, newChildProps as React.HTMLAttributes<HTMLElement>);
  }

  // Fallback for strings, multiple children, fragments, or other non-single-element children
  const { style: agtStyleFromRestPropsForSpan, ...otherRestPropsForSpan } = props;
  return (
    <span
      style={{
        ...cssProperties,
        ...(agtStyleFromRestPropsForSpan || {}), // Merge with style from ...props
      }}
      className={cn(
        gradientEffectClasses,
        'inline-block',
        className, // User-provided className for the span (from main function args)
      )}
      {...otherRestPropsForSpan}   // Spread other props like id, onClick for the span
    >
      {text ?? children}
    </span>
  );
}
