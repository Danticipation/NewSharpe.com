import { ArrowRightIcon } from "@radix-ui/react-icons";
import { ComponentPropsWithoutRef, ReactNode, forwardRef, isValidElement, cloneElement } from "react";

import { Button } from "@/components/shadcnui/button";
import { cn } from "@/lib/utils";

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
  className?: string;
}

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  name?: string;
  className: string; // Assuming className is always needed for basic styling
  background?: ReactNode;
  Icon?: React.ElementType;
  description?: string;
  href?: string;
  cta?: string;
  children?: ReactNode; // Added to allow custom content
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[22rem] grid-cols-3 gap-4",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

const BentoCard = forwardRef<HTMLDivElement, BentoCardProps>(({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  children, // Added children
  ...props
}, ref) => {
  // Resolve the Icon component
  // Handles cases where Icon might be a module object with a .default export.
  let ResolvedIcon = Icon;
  if (Icon && typeof Icon === "object" && "default" in Icon) {
    ResolvedIcon = (Icon as { default: React.ElementType | undefined })?.default;
  }

  let iconToRender: ReactNode = null;
  const iconClasses = "h-12 w-12 origin-left transform-gpu text-neutral-700 transition-all duration-300 ease-in-out group-hover:scale-75";

  if (ResolvedIcon) {
    if (isValidElement(ResolvedIcon)) {
      // Icon is already a JSX element, e.g., <WalletCards />
      // Clone it to add/merge className.
      const originalElement = ResolvedIcon as JSX.Element;
      iconToRender = cloneElement(originalElement, {
        className: cn(originalElement.props.className, iconClasses),
      });
    } else if (
      typeof ResolvedIcon === "string" ||
      typeof ResolvedIcon === "function" ||
      (typeof ResolvedIcon === "object" &&
        ResolvedIcon !== null &&
        "$$typeof" in ResolvedIcon)
    ) {
      // ResolvedIcon is a component type (string for HTML tags, function/class for components,
      // or a forwardRef/memo component)
      const ComponentToRender = ResolvedIcon as React.ElementType;
      iconToRender = <ComponentToRender className={iconClasses} />;
    }
    // Silently ignore invalid Icon prop types.
    // This prevents console errors for cases like Icon being an empty object
    // from a dynamic import that resolved to nothing renderable.
  }

  return (
    <>
      <style>

        {
          `
            .forced_img > *:first-child {
              right: 0;
              left: 0;
            }
              .forced_img{
              width:100%;
              height:100%}
        `
        }
      </style>
      <div
        ref={ref}
        // key={name} // Key should be handled by the parent mapping the component
        className={cn(
          "group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-xl",
          // light styles
          "bg-background [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
          // dark styles
          "transform-gpu dark:bg-background dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]",
          className,
        )}
        {...props}
      >
        {children ? (
          children // Render children if provided
        ) : (
          // Otherwise, render the default structure conditionally
          <>
            {background && <div className="forced_img" >{background} </div>}
            {(iconToRender || name || description) && (
              <div className="pointer-events-none z-10 flex transform-gpu flex-col gap-1 p-6 transition-all duration-300 group-hover:-translate-y-10">
                {iconToRender}
                {name && (
                  <h3 className="text-xl font-semibold text-neutral-700 dark:text-neutral-300">
                    {name}
                  </h3>
                )}
                {description && (
                  <p className="max-w-lg text-neutral-400">{description}</p>
                )}
              </div>
            )}
            {href && cta && (
              <div
                className={cn(
                  "pointer-events-none absolute bottom-0 flex w-full translate-y-10 transform-gpu flex-row items-center p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100",
                )}
              >
                <Button
                  variant="ghost"
                  asChild
                  size="sm"
                  className="pointer-events-auto"
                >
                  <a href={href}>
                    {cta}
                    <ArrowRightIcon className="ms-2 h-4 w-4 rtl:rotate-180" />
                  </a>
                </Button>
              </div>
            )}
            {/* This overlay can be present regardless of children or default content */}
            <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-black/[.03] group-hover:dark:bg-neutral-800/10" />
          </>
        )}
      </div>

    </>

  )
  
});

BentoCard.displayName = "BentoCard";

export { BentoCard, BentoGrid };
