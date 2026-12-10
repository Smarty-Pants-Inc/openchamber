"use client"

import * as React from "react";
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { cn } from "@/lib/utils";

const Collapsible = BaseCollapsible.Root;

type AsChildRenderProps = {
  render?: React.ReactElement;
  children?: React.ReactNode;
};

type TriggerProps = React.ComponentProps<typeof BaseCollapsible.Trigger> & { asChild?: boolean };

const CollapsibleTrigger = ({
  className,
  asChild,
  children,
  ...props
}: TriggerProps) => {
  const renderProps: AsChildRenderProps = asChild && React.isValidElement(children)
    ? { render: children as React.ReactElement }
    : { children };
  return (
    <BaseCollapsible.Trigger
      className={cn(
        "flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-foreground hover:bg-interactive-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className
      )}
      {...props}
      {...renderProps}
    />
  );
};

/** The shared disclosure content motion: a short opacity fade, none under reduced motion. Pair it with a starting
 * style (`data-[starting-style]:opacity-0` here; CSS `starting:opacity-0` for a panel that mounts on open). */
export const DISCLOSURE_CONTENT_MOTION = "transition-opacity duration-100 ease-out motion-reduce:transition-none";

const CollapsibleContent = ({
  className,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Panel>) => (
  <BaseCollapsible.Panel
    className={cn(
      DISCLOSURE_CONTENT_MOTION,
      "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
      className,
    )}
    {...props}
  />
);

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
