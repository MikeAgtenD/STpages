import { NextRequest, NextResponse } from 'next/server';
import { readPageHtml } from '@/lib/pages';

type RouteContext = { params: Promise<{ path: string[] }> };

export async function GET(_request: NextRequest, context: RouteContext) {
  const { path } = await context.params;
  const slugPath = path.join('/');
  const html = readPageHtml(slugPath);

  if (!html) {
    return NextResponse.json({ error: 'Page not found' }, { status: 404 });
  }

  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
