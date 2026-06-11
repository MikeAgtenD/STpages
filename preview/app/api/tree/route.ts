import { NextResponse } from 'next/server';
import { buildTree, countFiles, PAGES_ROOT } from '@/lib/pages';
import fs from 'fs';

export async function GET() {
  if (!fs.existsSync(PAGES_ROOT)) {
    return NextResponse.json({ error: 'pages/ directory not found' }, { status: 404 });
  }

  const tree = buildTree(PAGES_ROOT);
  const total = countFiles(tree);

  return NextResponse.json({ tree, total, root: 'pages' });
}
