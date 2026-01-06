"use client";

import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  motion,
  MotionProps,
  Variants,
  TargetAndTransition,
} from "framer-motion";
import React, { ElementType, ReactNode } from "react";

type AnimationType = "text" | "word" | "character" | "line";
type AnimationVariant =
  | "fadeIn"
  | "blurIn"
  | "blurInUp"
  | "blurInDown"
  | "slideUp"
  | "slideDown"
  | "slideLeft"
  | "slideRight"
  | "scaleUp"
  | "scaleDown";

interface TextAnimateProps extends MotionProps {
  /**
   * The text content or React nodes to animate
   */
  children: ReactNode;
  /**
   * The class name to be applied to the component
   */
  className?: string;
  /**
   * The class name to be applied to each segment
   */
  segmentClassName?: string;
  /**
   * The delay before the animation starts
   */
  delay?: number;
  /**
   * The duration of the animation
   */
  duration?: number;
  /**
   * Custom motion variants for the animation
   */
  variants?: Variants;
  /**
   * The element type to render
   */
  as?: ElementType;
  /**
   * How to split the text ("text", "word", "character")
   */
  by?: AnimationType;
  /**
   * Whether to start animation when component enters viewport
   */
  startOnView?: boolean;
  /**
   * Whether to animate only once
   */
  once?: boolean;
  /**
   * The animation preset to use
   */
  animation?: AnimationVariant;
}

// Removed unused staggerTimings

const defaultContainerVariants = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      delayChildren: 0,
      staggerChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const defaultItemVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
  },
  exit: {
    opacity: 0,
  },
};

const defaultItemAnimationVariants: Record<
  AnimationVariant,
  { container: Variants; item: Variants }
> = {
  fadeIn: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, y: 20 },
      show: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.3,
        },
      },
      exit: {
        opacity: 0,
        y: 20,
        transition: { duration: 0.3 },
      },
    },
  },
  blurIn: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(10px)" },
      show: {
        opacity: 1,
        filter: "blur(0px)",
        transition: {
          duration: 0.3,
        },
      },
      exit: {
        opacity: 0,
        filter: "blur(10px)",
        transition: { duration: 0.3 },
      },
    },
  },
  blurInUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(10px)", y: 20 },
      show: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: {
          y: { duration: 0.3 },
          opacity: { duration: 0.4 },
          filter: { duration: 0.3 },
        },
      },
      exit: {
        opacity: 0,
        filter: "blur(10px)",
        y: 20,
        transition: {
          y: { duration: 0.3 },
          opacity: { duration: 0.4 },
          filter: { duration: 0.3 },
        },
      },
    },
  },
  blurInDown: {
    container: defaultContainerVariants,
    item: {
      hidden: { opacity: 0, filter: "blur(10px)", y: -20 },
      show: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: {
          y: { duration: 0.3 },
          opacity: { duration: 0.4 },
          filter: { duration: 0.3 },
        },
      },
    },
  },
  slideUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { y: 20, opacity: 0 },
      show: {
        y: 0,
        opacity: 1,
        transition: {
          duration: 0.3,
        },
      },
      exit: {
        y: -20,
        opacity: 0,
        transition: {
          duration: 0.3,
        },
      },
    },
  },
  slideDown: {
    container: defaultContainerVariants,
    item: {
      hidden: { y: -20, opacity: 0 },
      show: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.3 },
      },
      exit: {
        y: 20,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
  slideLeft: {
    container: defaultContainerVariants,
    item: {
      hidden: { x: 20, opacity: 0 },
      show: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.3 },
      },
      exit: {
        x: -20,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
  slideRight: {
    container: defaultContainerVariants,
    item: {
      hidden: { x: -20, opacity: 0 },
      show: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.3 },
      },
      exit: {
        x: 20,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
  scaleUp: {
    container: defaultContainerVariants,
    item: {
      hidden: { scale: 0.5, opacity: 0 },
      show: {
        scale: 1,
        opacity: 1,
        transition: {
          duration: 0.3,
          scale: {
            type: "spring",
            damping: 15,
            stiffness: 300,
          },
        },
      },
      exit: {
        scale: 0.5,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
  scaleDown: {
    container: defaultContainerVariants,
    item: {
      hidden: { scale: 1.5, opacity: 0 },
      show: {
        scale: 1,
        opacity: 1,
        transition: {
          duration: 0.3,
          scale: {
            type: "spring",
            damping: 15,
            stiffness: 300,
          },
        },
      },
      exit: {
        scale: 1.5,
        opacity: 0,
        transition: { duration: 0.3 },
      },
    },
  },
};

export function TextAnimate(initialProps: TextAnimateProps) {
  const {
    children,
    delay = 0, // Default delay prop
    duration = 0.3, // Default duration prop for stagger calculation if not in variants
    variants: userVariants,
    className,
    segmentClassName,
    as: Component = "p",
    startOnView = true,
    once = false,
    by = "word",
    animation = "fadeIn", // Default value for animation
    ...restProps // Captures other props passed to MotionComponent
  } = initialProps;

  // Explicitly type MotionizedComponent to simplify type inference at usage site
  const MotionizedComponent: React.FC<
    MotionProps & {
      className?: string;
      viewport?: { once?: boolean };
      [key: string]: unknown;
    }
  > =
    typeof Component === "string"
      ? (motion[Component as keyof typeof motion] as unknown as React.FC<MotionProps>) // Cast to unknown then to FC to bypass complex type resolution here
      : (motion(Component as React.ComponentType<object>) as unknown as React.FC<MotionProps>); // Same for custom components

  let segments: (string | ReactNode)[];
  let effectiveBy = by; // Use 'by' for string children, or a default for ReactNode children

  if (typeof children === "string") {
    const textToAnimate = children;
    switch (by) {
      case "word":
        segments = textToAnimate.split(/(\s+)/);
        break;
      case "character":
        segments = textToAnimate.split("");
        break;
      case "line":
        segments = textToAnimate.split("\n");
        break;
      case "text":
      default:
        segments = [textToAnimate];
        break;
    }
  } else {
    segments = React.Children.toArray(children);
    effectiveBy = "text"; // Treat as animating whole elements, use "text" stagger timing
  }

  // Prevent division by zero if segments is empty
  const numSegments = segments.length > 0 ? segments.length : 1;

  let containerMotionVariants: Variants;
  let itemMotionVariants: Variants;

  if (userVariants) {
    // User has provided custom variants.
    containerMotionVariants = { ...userVariants }; // Make a copy

    // Adapt 'visible' to 'show' if used (Framer Motion convention)
    if (containerMotionVariants.visible && !containerMotionVariants.show) {
      containerMotionVariants.show = containerMotionVariants.visible;
      delete containerMotionVariants.visible;
    }

    // Ensure 'hidden' and 'show' states exist, falling back to defaults if not fully specified
    containerMotionVariants.hidden = containerMotionVariants.hidden || defaultContainerVariants.hidden;
    containerMotionVariants.show = containerMotionVariants.show || defaultContainerVariants.show;
    containerMotionVariants.exit = containerMotionVariants.exit || defaultContainerVariants.exit; // Use default if user doesn't provide exit

    // Ensure transition object exists for 'show' and 'exit' states
    const showState: TargetAndTransition = 
      (typeof containerMotionVariants.show === 'object' && containerMotionVariants.show !== null)
      ? { ...(containerMotionVariants.show as TargetAndTransition) } 
      : {};
    const exitState: TargetAndTransition = 
      (typeof containerMotionVariants.exit === 'object' && containerMotionVariants.exit !== null)
      ? { ...(containerMotionVariants.exit as TargetAndTransition) }
      : {};
    
    showState.transition = { ...(showState.transition || {}) };
    exitState.transition = { ...(exitState.transition || {}) };

    // Prioritize user's stagger/delay from their variants, then props, then calculated
    showState.transition.delayChildren = showState.transition.delayChildren ?? delay;
    showState.transition.staggerChildren = showState.transition.staggerChildren ?? (duration / numSegments);

    exitState.transition.staggerChildren = exitState.transition.staggerChildren ?? (duration / numSegments);
    exitState.transition.staggerDirection = exitState.transition.staggerDirection ?? -1;
    
    containerMotionVariants.show = showState;
    containerMotionVariants.exit = exitState;

    // Item variants are the states themselves, without the container's transition
    const hiddenItemStateTarget = (typeof containerMotionVariants.hidden === 'object' && containerMotionVariants.hidden !== null)
        ? containerMotionVariants.hidden
        : defaultItemVariants.hidden || {}; // Ensure hidden is an object (Target)

    const showItemTarget = { ...showState };
    delete showItemTarget.transition;
    const exitItemTarget = { ...exitState };
    delete exitItemTarget.transition;
    
    itemMotionVariants = {
      hidden: hiddenItemStateTarget as TargetAndTransition, // Treat as Target for items
      show: showItemTarget, 
      exit: exitItemTarget,
    };

  } else {
    // No custom variants from user, use animation presets.
    let chosenAnimationPreset = defaultItemAnimationVariants[animation as AnimationVariant];
    if (!chosenAnimationPreset) {
      console.warn(`TextAnimate: Animation preset "${animation}" is invalid. Defaulting to "fadeIn".`);
      chosenAnimationPreset = defaultItemAnimationVariants.fadeIn;
    }
    if (!chosenAnimationPreset) { 
        console.error(`TextAnimate: Critical - "fadeIn" preset is missing. Using basic opacity defaults.`);
        chosenAnimationPreset = { container: defaultContainerVariants, item: defaultItemVariants };
    }

    const presetContainerShow = chosenAnimationPreset.container?.show;
    const presetContainerExit = chosenAnimationPreset.container?.exit;
    const showTarget = (typeof presetContainerShow === 'object' && presetContainerShow !== null) ? presetContainerShow : {};
    const exitTarget = (typeof presetContainerExit === 'object' && presetContainerExit !== null) ? presetContainerExit : {};
    const showTransitionFromPreset = (typeof presetContainerShow === 'object' && presetContainerShow !== null) ? presetContainerShow.transition : undefined;
    const exitTransitionFromPreset = (typeof presetContainerExit === 'object' && presetContainerExit !== null) ? presetContainerExit.transition : undefined;

    containerMotionVariants = {
      ...(chosenAnimationPreset.container), 
      show: {
        ...showTarget,
        transition: {
          ...(showTransitionFromPreset || {}),
          delayChildren: delay,
          staggerChildren: duration / numSegments,
        },
      },
      exit: {
        ...exitTarget,
        transition: {
          ...(exitTransitionFromPreset || {}),
          staggerChildren: duration / numSegments,
          staggerDirection: -1,
        },
      },
    };
    itemMotionVariants = chosenAnimationPreset.item;
  }

  return (
    <AnimatePresence mode="popLayout">
      <MotionizedComponent
        variants={containerMotionVariants as Variants}
        initial="hidden"
        whileInView={startOnView ? "show" : undefined}
        animate={startOnView ? undefined : "show"}
        exit="exit"
        className={cn(
          typeof children === "string" && "whitespace-pre-wrap",
          className,
        )}
        viewport={{ once }}
        {...restProps}
      >
        {segments.map((segment, i) => {
          const isStringSegment = typeof segment === "string";
          const currentKey = isStringSegment
            ? `${effectiveBy}-${segment}-${i}`
            : `child-${i}`;

          let displayStyle = "";
          if (isStringSegment) {
            // Use 'effectiveBy' here if 'by' prop should be respected for string line breaks
            // or stick to original 'by' if 'effectiveBy' is only for stagger timing.
            // Sticking to original 'by' for string display logic:
            displayStyle = by === "line" ? "block" : "inline-block whitespace-pre";
          } else {
            displayStyle = "inline-block"; // Default for component children
          }

          return (
            <motion.span
              key={currentKey}
              variants={itemMotionVariants as Variants}
              // Removed custom prop to rely on container's staggerChildren
              className={cn(
                displayStyle,
                isStringSegment && by === "character" && "", // Original logic for character (was an empty string)
                segmentClassName,
              )}
            >
              {segment}
            </motion.span>
          );
        })}
      </MotionizedComponent>
    </AnimatePresence>
  );
}
