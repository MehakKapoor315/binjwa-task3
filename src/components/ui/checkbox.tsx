import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { cn } from "../../lib/utils";

export function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root className={cn("peer h-4 w-4 shrink-0 rounded border border-[#102A43]/30 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] data-[state=checked]:border-[#FF7A00] data-[state=checked]:bg-[#FF7A00]", className)} {...props}>
      <CheckboxPrimitive.Indicator className="flex items-center justify-center text-white">
        <Check className="h-3 w-3" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
