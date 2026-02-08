"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { TICKER_ITEMS } from "@/lib/data"
import { NewsItem } from "@/types"

export function Ticker() {
    const [items, setItems] = useState<NewsItem[]>(TICKER_ITEMS)

    return (
        <div className="flex h-8 items-center bg-black border-b border-primary/20 overflow-hidden whitespace-nowrap relative">
            <div className="flex items-center animate-ticker space-x-8">
                {/* Duplicate items for infinite scroll illusion */}
                {[...items, ...items, ...items].map((item, i) => (
                    <div key={`${item.id}-${i}`} className="flex items-center space-x-2 text-xs font-mono">
                        <span className={cn(
                            "font-bold",
                            item.type === "release" ? "text-primary" :
                                item.type === "alert" ? "text-red-500" : "text-white"
                        )}>
                            {item.type === "alert" ? "⚠ " : "● "}
                            {item.text}
                        </span>
                        <span className="text-muted-foreground opacity-50">[{item.source}]</span>
                    </div>
                ))}
            </div>

            {/* Gradients to fade out edges */}
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-black to-transparent pointer-events-none" />
        </div>
    )
}
