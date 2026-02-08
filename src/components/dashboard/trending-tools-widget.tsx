"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, ArrowUpRight } from "lucide-react"
import { TRENDING_TOOLS } from "@/lib/data"

export function TrendingToolsWidget() {
    return (
        <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Trending Tools</CardTitle>
                <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent className="space-y-4">
                {TRENDING_TOOLS.map((tool) => (
                    <div key={tool.name} className="flex items-center justify-between border-b border-border pb-2 last:border-0 last:pb-0">
                        <div className="space-y-1">
                            <p className="font-medium leading-none">{tool.name}</p>
                            <p className="text-xs text-muted-foreground">{tool.category}</p>
                        </div>
                        <div className="flex flex-col items-end space-y-1">
                            <Badge variant="secondary" className="font-mono text-xs text-primary">
                                {tool.growth}
                            </Badge>
                            <span className="text-[10px] text-muted-foreground">{tool.users} users</span>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}
