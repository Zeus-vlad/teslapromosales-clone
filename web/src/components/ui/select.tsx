import * as React from "react";
import { cn } from "@/lib/utils";

function Select({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <select data-slot="select"
      className={cn(
        "border border-input bg-transparent flex h-9 w-full items-center justify-between rounded-md px-3 py-2 text-sm shadow-xs outline-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-ring",
        className,
      )}
      {...props}>
      {children}
    </select>
  );
}

export { Select };
