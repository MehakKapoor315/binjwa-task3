import * as React from "react";
import { cn } from "../../lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("rounded-2xl border border-[#102A43]/10 bg-white/90 shadow-premium backdrop-blur-sm", className)} {...props} />;
}
