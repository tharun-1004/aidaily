"use client"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { LEADERBOARD_MODELS } from "@/lib/data"

export function LeaderboardWidget() {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-primary">Live LLM Leaderboard</h3>
                <Badge variant="outline" className="text-xs font-mono">UPDATED: 2m ago</Badge>
            </div>
            <div className="rounded-md border border-border bg-card/50">
                <Table>
                    <TableHeader>
                        <TableRow className="border-border hover:bg-transparent">
                            <TableHead className="w-[60px] text-primary">RK</TableHead>
                            <TableHead>Model</TableHead>
                            <TableHead>Company</TableHead>
                            <TableHead className="text-right">ELO</TableHead>
                            <TableHead className="text-right hidden sm:table-cell">Context</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {LEADERBOARD_MODELS.map((model) => (
                            <TableRow key={model.name} className="border-border hover:bg-muted/50 font-mono text-sm">
                                <TableCell className="font-medium text-primary">{model.rank}</TableCell>
                                <TableCell>{model.name}</TableCell>
                                <TableCell className="text-muted-foreground">{model.company}</TableCell>
                                <TableCell className="text-right font-bold">{model.elo}</TableCell>
                                <TableCell className="text-right hidden sm:table-cell">{model.context}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
