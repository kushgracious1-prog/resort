"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
  className?: string;
}

export function Accordion({ items, defaultOpenId, className }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId || null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className={cn("divide-y divide-sand-grey border-y border-sand-grey", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-4">
            <button
              onClick={() => toggle(item.id)}
              className="w-full flex items-center justify-between text-left focus:outline-none group py-2 cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="font-serif text-lg md:text-xl text-deep-olive group-hover:text-terracotta transition-colors">
                {item.title}
              </span>
              <ChevronDown
                className={cn(
                  "w-5 h-5 text-deep-olive/60 transition-transform duration-200",
                  isOpen && "transform rotate-180 text-terracotta"
                )}
              />
            </button>
            {isOpen && (
              <div className="mt-3 pt-2 text-sm text-deep-olive/80 leading-relaxed font-sans pr-6">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
