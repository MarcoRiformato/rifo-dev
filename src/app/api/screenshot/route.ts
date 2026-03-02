import { NextRequest, NextResponse } from 'next/server'

/**
 * Proxy route for website screenshots.
 * Fetches from thum.io server-side so no Referer header is sent,
 * bypassing hotlink protection on the free tier.
 *
 * Usage: /api/screenshot?url=https://example.com
 */
export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url)
    const url = searchParams.get('url')

    if (!url) {
        return NextResponse.json({ error: 'Missing url parameter' }, { status: 400 })
    }

    try {
        const screenshotUrl = `https://image.thum.io/get/${url}`

        const res = await fetch(screenshotUrl, {
            headers: {
                'User-Agent':
                    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            },
            // Cache at the edge for 24 hours
            next: { revalidate: 86400 },
        })

        if (!res.ok) {
            return NextResponse.json(
                { error: `Screenshot service returned ${res.status}` },
                { status: 502 },
            )
        }

        const buffer = await res.arrayBuffer()
        const contentType = res.headers.get('content-type') ?? 'image/jpeg'

        return new NextResponse(buffer, {
            headers: {
                'Content-Type': contentType,
                'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
            },
        })
    } catch {
        return NextResponse.json({ error: 'Failed to fetch screenshot' }, { status: 500 })
    }
}
