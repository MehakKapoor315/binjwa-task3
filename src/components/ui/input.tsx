import * as React from "react";
import { cn } from "../../lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(({ className, ...props }, ref) => (
  <input
    className={cn(
      "flex h-10 w-full rounded-2xl border border-[#102A43]/20 bg-white px-3 py-2 text-sm text-[#0B1F3A] placeholder:text-[#102A43]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]",
      className,
    )}
    ref={ref}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
