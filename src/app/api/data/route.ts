import { NextResponse } from 'next/server';
import { fetchArxivPapers, fetchTechNews } from '@/lib/api-clients';

export async function GET() {
    try {
        const [papers, news] = await Promise.all([
            fetchArxivPapers(),
            fetchTechNews()
        ]);

        return NextResponse.json({
            papers,
            news
        });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
    }
}
