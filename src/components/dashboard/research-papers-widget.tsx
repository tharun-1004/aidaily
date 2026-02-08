"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Sparkles, RefreshCcw } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { RESEARCH_PAPERS } from "@/lib/data" // Keep as fallback
import { useEffect, useState } from "react"
import { Paper } from "@/types"
import { Button } from "@/components/ui/button"

export function ResearchPapersWidget() {
    const [papers, setPapers] = useState<Paper[]>(RESEARCH_PAPERS)
    const [loading, setLoading] = useState(true)

    const fetchData = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/data')
            const data = await res.json()
            if (data.papers && data.papers.length > 0) {
                setPapers(data.papers)
            }
        } catch (error) {
            console.error("Failed to fetch papers", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <Card className="h-full flex flex-col relative group">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Research Highlights (ArXiv)</CardTitle>
                <div className="flex items-center space-x-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={fetchData}
                        disabled={loading}
                    >
                        <RefreshCcw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
                    </Button>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                </div>
            </CardHeader>
            <CardContent className="flex-1 p-0">
                <ScrollArea className="h-[300px] px-6">
                    <div className="space-y-6 pb-6 pt-2">
                        {papers.map((paper, i) => (
                            <div key={i} className="flex flex-col space-y-2">
                                <div className="flex items-start justify-between">
                                    <a
                                        href={paper.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-semibold text-sm leading-tight hover:text-primary cursor-pointer line-clamp-2"
                                    >
                                        {paper.title}
                                    </a>
                                    <div className="flex space-x-1 shrink-0 ml-2">
                                        {paper.tags.map(tag => (
                                            <Badge key={tag} variant="outline" className="text-[10px] px-1 h-5">{tag}</Badge>
                                        ))}
                                    </div>
                                </div>
                                <p className="text-xs text-muted-foreground">{paper.authors} • {paper.publishedAt}</p>
                                <div className="bg-muted/30 p-2 rounded-md border border-border/50">
                                    <div className="flex items-center space-x-1 mb-1">
                                        <Sparkles className="h-3 w-3 text-primary" />
                                        <span className="text-[10px] font-bold text-primary uppercase">Summary</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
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
