"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import React, {
  ComponentPropsWithoutRef,
  useEffect,
  useMemo,
  useState,
} from "react";

export function AnimatedListItem({ children }: { children: React.ReactNode }) {
  const animations = {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1, originY: 0 },
    exit: { scale: 0, opacity: 0 },
    transition: { type: "spring", stiffness: 350, damping: 40 } as const,
  };

  return (
    <motion.div {...animations} layout className="mx-auto w-full">
      {children}
    </motion.div>
  );
}

export interface AnimatedListProps extends ComponentPropsWithoutRef<"div"> {
  children: React.ReactNode;
  delay?: number;
}

export const AnimatedList = React.memo(
  ({ children, className, delay = 1000, ...props }: AnimatedListProps) => {
    const [index, setIndex] = useState(0);

    // Filter out null/undefined children to ensure only valid React nodes are processed
    const validChildrenArray = useMemo(
      () => React.Children.toArray(children).filter(child => child != null),
      [children],
    );

    useEffect(() => {
      // If there are 0 or 1 valid children, no animation sequence is needed.
      // Ensure index is 0 for these cases.
      if (validChildrenArray.length <= 1) {
        if (index !== 0) {
          setIndex(0);
        }
        return;
      }

      // Animate if there are more items to show
      if (index < validChildrenArray.length - 1) {
        const timeout = setTimeout(() => {
          setIndex((prevIndex) => prevIndex + 1); // Increment index to show next item
        }, delay);

        return () => clearTimeout(timeout);
      }
    }, [index, delay, validChildrenArray, validChildrenArray.length]);

    const itemsToShow = useMemo(() => {
      // Slice the array of valid children and reverse it to show newest items first or maintain order
      // The .reverse() means the last item to be added to itemsToShow appears at the top of the list visually.
      return validChildrenArray.slice(0, index + 1).reverse();
    }, [index, validChildrenArray]);

    return (
      <div
        className={cn(`flex flex-col items-center gap-4`, className)}
        {...props}
      >
        <AnimatePresence>
          {itemsToShow.map((item, idx) => {
            // Use the item's key if it's a ReactElement and has a key, otherwise fallback to index.
            // This handles children that are strings, numbers, or elements without explicit keys.
            const key = (React.isValidElement(item) && item.key != null) ? item.key : idx;
            return (
              <AnimatedListItem key={key}>
                {item}
              </AnimatedListItem>
            );
          })}
        </AnimatePresence>
      </div>
    );
  },
);

AnimatedList.displayName = "AnimatedList";
