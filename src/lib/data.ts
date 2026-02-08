import { NewsItem, Model, Tool, Paper, UserStats } from "@/types"

export const TICKER_ITEMS: NewsItem[] = [
    { id: "1", text: "OPENAI RELEASES GPT-5 PREVIEW", source: "OpenAI Blog", type: "release", priority: "high" },
    { id: "2", text: "ANTHROPIC RAISES $2B SERIES D", source: "TechCrunch", type: "news", priority: "medium" },
    { id: "3", text: "GOOGLE GEMINI 2.0 BENCHMARKS LEAKED", source: "X.com", type: "alert", priority: "high" },
    { id: "4", text: "META RELEASES LLAMA 4 405B", source: "Meta AI", type: "release", priority: "high" },
    { id: "5", text: "MISTRAL LARGE 2 NOW AVAILABLE", source: "Mistral", type: "news", priority: "medium" },
]

export const LEADERBOARD_MODELS: Model[] = [
    { rank: 1, name: "GPT-5 Preview", company: "OpenAI", elo: 1345, context: "128k", license: "Proprietary" },
    { rank: 2, name: "Gemini 1.5 Pro", company: "Google", elo: 1320, context: "2M", license: "Proprietary" },
    { rank: 3, name: "Claude 3.5 Opus", company: "Anthropic", elo: 1318, context: "200k", license: "Proprietary" },
    { rank: 4, name: "Llama 3 70B", company: "Meta", elo: 1290, context: "8k", license: "Open Weights" },
    { rank: 5, name: "Mistral Large", company: "Mistral", elo: 1288, context: "32k", license: "Proprietary" },
]

export const TRENDING_TOOLS: Tool[] = [
    { name: "Cursor", category: "IDE", growth: "+450%", users: "150k" },
    { name: "Perplexity", category: "Search", growth: "+320%", users: "2.5M" },
    { name: "Devin", category: "Agent", growth: "+180%", users: "12k" },
    { name: "Sora", category: "Video", growth: "Waitlist", users: "1M+" },
    { name: "Claude 3.5", category: "LLM", growth: "+95%", users: "800k" },
]

export const RESEARCH_PAPERS: Paper[] = [
    {
        title: "Scalable MatMul-Free Language Modeling",
        authors: "Zhu et al.",
        summary: "Proposes a matrix multiplication-free architecture that achieves transformer-level performance with significantly lower memory usage.",
        tags: ["Architecture", "Efficiency"]
    },
    {
        title: "ToRA: Tool-Integrated Reasoning Agents",
        authors: "Gou et al.",
        summary: "Introduces a framework for agents to seamlessly integrate external tools during the reasoning process, improving accuracy on math/code tasks.",
        tags: ["Agents", "Reasoning"]
    },
    {
        title: "YOLO-World: Real-Time Open-Vocabulary Object Detection",
        authors: "Cheng et al.",
        summary: "A new real-time object detection model that can identify objects based on open-vocabulary text descriptions without retraining.",
        tags: ["Computer Vision", "Real-time"]
    },
]

export const USER_STATS: UserStats = {
    totalPapers: 2345,
    newModels: 12,
    activeAgents: 573,
    sentimentIndex: 87.4
}
