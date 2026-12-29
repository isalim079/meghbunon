import * as React from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "default" | "content" | "narrow";
}

const sizeMap = {
  default: "max-w-[var(--container)]",
  content: "max-w-[var(--content)]",
  narrow: "max-w-3xl",
};

export function Container({
  size = "default",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-10 2xl:px-16",
        sizeMap[size],
        className
      )}
      {...props}
    />
  );
}
