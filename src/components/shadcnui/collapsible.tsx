import * as React from "react"
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"

const Collapsible = CollapsiblePrimitive.Root

const CollapsibleTrigger = React.forwardRef<
  React.ElementRef<typeof CollapsiblePrimitive.CollapsibleTrigger>,
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.CollapsibleTrigger>
>(({ children, ...props }, ref) => {
  const childrenArray = React.Children.toArray(children)
  if (childrenArray.length > 1) {
    return (
      <CollapsiblePrimitive.CollapsibleTrigger ref={ref} {...props} asChild>
        <div>{children}</div>
      </CollapsiblePrimitive.CollapsibleTrigger>
    )
  }
  return (
    <CollapsiblePrimitive.CollapsibleTrigger ref={ref} {...props}>
      {children}
    </CollapsiblePrimitive.CollapsibleTrigger>
  )
})
CollapsibleTrigger.displayName = "CollapsibleTrigger"

const CollapsibleContent = CollapsiblePrimitive.CollapsibleContent

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
