"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { TICKER_ITEMS } from "@/lib/data"
import { NewsItem } from "@/types"

export function Ticker() {
    const [items, setItems] = useState<NewsItem[]>(TICKER_ITEMS)

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const res = await fetch('/api/data')
                const data = await res.json()
                if (data.news && data.news.length > 0) {
                    setItems(data.news)
                }
            } catch (e) {
                console.error("Ticker fetch error", e)
            }
        }
        fetchNews()
    }, [])

    return (
        <div className="flex h-8 items-center bg-black border-b border-primary/20 overflow-hidden whitespace-nowrap relative group">
            <div className="flex items-center animate-ticker space-x-8 hover:[animation-play-state:paused]">
                {/* Duplicate items for infinite scroll illusion */}
                {[...items, ...items, ...items].map((item, i) => (
                    <div key={`${item.id}-${i}`} className="flex items-center text-xs font-mono">
                        <span className={cn(
                            "font-bold mr-2",
                            item.priority === "high" ? "text-red-500" : "text-primary"
                        )}>
                            {item.priority === "high" ? "ALERT" : "NEWS"} ::
                        </span>
                        <span className="text-muted-foreground mr-2">[{item.source}]</span>
                        <span className="text-foreground">{item.text}</span>
                    </div>
                ))}
            </div>
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black to-transparent pointer-events-none" />
        </div>
    )
}
