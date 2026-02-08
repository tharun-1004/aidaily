import Parser from 'rss-parser';
import { XMLParser } from 'fast-xml-parser';
import { Paper, NewsItem } from '@/types';

const rssParser = new Parser();
const xmlParser = new XMLParser({ ignoreAttributes: false });

export async function fetchArxivPapers(): Promise<Paper[]> {
    try {
        // Query for AI and ML papers, sorted by submittedDate, max 5
        const response = await fetch('http://export.arxiv.org/api/query?search_query=cat:cs.AI+OR+cat:cs.LG&sortBy=submittedDate&sortOrder=descending&max_results=5');
        const xml = await response.text();
        const result = xmlParser.parse(xml);

        // Handle case where result.feed.entry might be single object or array
        const entries = Array.isArray(result.feed.entry) ? result.feed.entry : [result.feed.entry];

        return entries.map((entry: any) => ({
            title: entry.title.replace(/\n/g, ' ').trim(),
            authors: Array.isArray(entry.author)
                ? entry.author[0].name + " et al."
                : entry.author.name,
            summary: entry.summary.replace(/\n/g, ' ').trim().slice(0, 150) + "...",
            tags: ["AI", "Research"], // Basic tagging for now
            publishedAt: new Date(entry.published).toLocaleDateString(),
            link: entry.id
        }));
    } catch (error) {
        console.error("Error fetching ArXiv papers:", error);
        return [];
    }
}

export async function fetchTechNews(): Promise<NewsItem[]> {
    try {
        // Example feed: TechCrunch AI
        const feed = await rssParser.parseURL('https://techcrunch.com/category/artificial-intelligence/feed/');

        return feed.items.slice(0, 10).map((item, index) => ({
            id: `news-${index}`,
            text: item.title?.toUpperCase() || "UNKNOWN TITLE",
            source: "TechCrunch",
            type: "news",
            timestamp: item.pubDate,
            priority: "medium"
        }));
    } catch (error) {
        console.error("Error fetching RSS news:", error);
        return [];
    }
}
