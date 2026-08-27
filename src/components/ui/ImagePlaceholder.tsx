import React from "react";
import { cn } from "@/lib/utils";

export interface ImagePlaceholderProps extends React.HTMLAttributes<HTMLDivElement> {
  caption: string;
  src?: string;
  aspectRatio?: "16/9" | "4/3" | "1/1" | "21/9" | "3/4" | "auto";
  heightClass?: string;
  className?: string;
}

export function ImagePlaceholder({
  caption,
  src,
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

  if (src) {
    return (
      <div
        className={cn(
          "relative overflow-hidden border border-sand-grey/80 bg-sand-light/60 rounded-none group",
          aspectStyles[aspectRatio] || "",
          heightClass || "",
          className
        )}
        {...props}
      >
        <img
          src={src}
          alt={caption}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-olive/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex items-end">
          <span className="text-[11px] font-sans text-limewash uppercase tracking-wider line-clamp-1">
            {caption}
          </span>
        </div>
      </div>
    );
  }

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
      <div className="absolute inset-0 bg-[radial-gradient(#C86D51_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
      <span className="relative z-10 max-w-[85%] font-medium">
        [Photo needed: {caption}]
      </span>
    </div>
  );
}
