export interface NewsItem {
    id: string
    text: string
    source: string
    type: "news" | "alert" | "release"
    timestamp?: string
    priority?: "high" | "medium" | "low"
}

export interface Model {
    rank: number
    name: string
    company: string
    elo: number
    context: string
    license: "Proprietary" | "Open Weights" | "Open Source"
}

export interface Tool {
    name: string
    category: string
    growth: string
    users: string
    description?: string
}

export interface Paper {
    title: string
    authors: string
    summary: string
    tags: string[]
    publishedAt?: string
    link?: string
}

export interface UserStats {
    totalPapers: number
    newModels: number
    activeAgents: number
    sentimentIndex: number
}
