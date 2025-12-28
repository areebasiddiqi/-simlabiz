import { NextRequest, NextResponse } from 'next/server';
import { performAudit } from '@/lib/auditChecks';

export async function POST(request: NextRequest) {
    try {
        const { url } = await request.json();

        if (!url) {
            return NextResponse.json({ error: 'URL is required' }, { status: 400 });
        }

        const report = await performAudit(url);
        return NextResponse.json(report);
    } catch (error) {
        console.error('Audit API Error:', error);
        return NextResponse.json({ error: 'Failed to perform audit' }, { status: 500 });
    }
}
