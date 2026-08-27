"use client";
import React, { useState } from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  defaultTabId?: string;
  className?: string;
}

export function Tabs({ items, defaultTabId, className }: TabsProps) {
  const [activeTab, setActiveTab] = useState<string>(defaultTabId || items[0]?.id || "");

  const currentItem = items.find((i) => i.id === activeTab) || items[0];

  return (
    <div className={cn("space-y-8", className)}>
      <div className="flex flex-wrap gap-2 border-b border-sand-grey pb-3">
        {items.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-5 py-2.5 text-xs tracking-widest uppercase transition-all font-sans cursor-pointer min-h-[44px]",
                isActive
                  ? "bg-deep-olive text-limewash border border-deep-olive font-medium"
                  : "bg-transparent text-deep-olive/70 hover:text-deep-olive hover:bg-sand-light/50 border border-transparent"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div>{currentItem?.content}</div>
    </div>
  );
}
