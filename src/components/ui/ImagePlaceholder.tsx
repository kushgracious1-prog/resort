import React from "react";
import { cn } from "@/lib/utils";

export interface ImagePlaceholderProps extends React.HTMLAttributes<HTMLDivElement> {
  caption: string;
  aspectRatio?: "16/9" | "4/3" | "1/1" | "21/9" | "3/4" | "auto";
  heightClass?: string;
  className?: string;
}

export function ImagePlaceholder({
  caption,
  aspectRatio = "16/9",
  heightClass,
  className,
  ...props
}: ImagePlaceholderProps) {
  const aspectStyles: Record<string, string> = {
    "16/9": "aspect-[16/9]",
    "4/3": "aspect-[4/3]",
    "1/1": "aspect-square",
    "21/9": "aspect-[21/9]",
    "3/4": "aspect-[3/4]",
    "auto": "",
  };

  return (
    <div
      className={cn(
        "relative flex items-center justify-center p-6 border border-sand-grey/80 bg-sand-light/60 text-center text-xs tracking-wider uppercase font-sans text-deep-olive/70 rounded-none select-none overflow-hidden",
        aspectStyles[aspectRatio] || "",
        heightClass || "",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-[radial-gradient(#C17A52_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
      <span className="relative z-10 max-w-[85%] font-medium">
        [Photo needed: {caption}]
      </span>
    </div>
  );
}
