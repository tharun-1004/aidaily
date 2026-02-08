"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Sparkles } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { RESEARCH_PAPERS } from "@/lib/data"

export function ResearchPapersWidget() {
    return (
        <Card className="h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Research Highlights</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="flex-1 p-0">
                <ScrollArea className="h-[300px] px-6">
                    <div className="space-y-6 pb-6">
                        {RESEARCH_PAPERS.map((paper, i) => (
                            <div key={i} className="flex flex-col space-y-2">
                                <div className="flex items-start justify-between">
                                    <h4 className="font-semibold text-sm leading-tight hover:text-primary cursor-pointer line-clamp-2">
                                        {paper.title}
                                    </h4>
                                    <div className="flex space-x-1 shrink-0 ml-2">
                                        {paper.tags.map(tag => (
                                            <Badge key={tag} variant="outline" className="text-[10px] px-1 h-5">{tag}</Badge>
                                        ))}
                                    </div>
                                </div>
                                <p className="text-xs text-muted-foreground">{paper.authors}</p>
                                <div className="bg-muted/30 p-2 rounded-md border border-border/50">
                                    <div className="flex items-center space-x-1 mb-1">
                                        <Sparkles className="h-3 w-3 text-primary" />
                                        <span className="text-[10px] font-bold text-primary uppercase">AI Summary</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        {paper.summary}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    )
}
