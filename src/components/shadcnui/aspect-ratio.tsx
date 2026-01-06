import * as React from "react"
import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio"

const AspectRatio = React.forwardRef<
  React.ElementRef<typeof AspectRatioPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof AspectRatioPrimitive.Root>
>(({ children, ...props }, ref) => {
  const childrenArray = React.Children.toArray(children)
  if (childrenArray.length > 1) {
    return (
      <AspectRatioPrimitive.Root ref={ref} {...props} asChild>
        <div>{children}</div>
      </AspectRatioPrimitive.Root>
    )
  }
  return (
    <AspectRatioPrimitive.Root ref={ref} {...props}>
      {children}
    </AspectRatioPrimitive.Root>
  )
})
AspectRatio.displayName = "AspectRatio"

export { AspectRatio }
