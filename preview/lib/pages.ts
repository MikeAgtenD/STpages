import fs from 'fs';
import path from 'path';

export const PAGES_ROOT = path.resolve(process.cwd(), '..', 'pages');

export type TreeNode =
  | { type: 'folder'; name: string; path: string; children: TreeNode[] }
  | { type: 'file'; name: string; path: string; slug: string };

export function buildTree(dir: string, relative = ''): TreeNode[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  const folders: TreeNode[] = [];
  const files: TreeNode[] = [];

  for (const entry of entries) {
    const relPath = relative ? `${relative}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      folders.push({
        type: 'folder',
        name: entry.name,
        path: relPath,
        children: buildTree(path.join(dir, entry.name), relPath),
      });
    } else if (entry.name.endsWith('.html')) {
      const slug = entry.name.replace(/\.html$/, '');
      files.push({
        type: 'file',
        name: entry.name,
        path: relPath,
        slug: relative ? `${relative}/${slug}` : slug,
      });
    }
  }

  folders.sort((a, b) => a.name.localeCompare(b.name));
  files.sort((a, b) => a.name.localeCompare(b.name));

  return [...folders, ...files];
}

export function countFiles(nodes: TreeNode[]): number {
  return nodes.reduce((sum, node) => {
    if (node.type === 'file') return sum + 1;
    return sum + countFiles(node.children);
  }, 0);
}

export function resolvePagePath(slugPath: string): string | null {
  const normalized = slugPath.replace(/\\/g, '/').replace(/^\/+/, '');
  if (!normalized || normalized.includes('..')) return null;

  const filePath = path.join(PAGES_ROOT, `${normalized}.html`);
  const resolved = path.resolve(filePath);

  if (!resolved.startsWith(PAGES_ROOT)) return null;
  if (!fs.existsSync(resolved)) return null;

  return resolved;
}

export function readPageHtml(slugPath: string): string | null {
  const filePath = resolvePagePath(slugPath);
  if (!filePath) return null;
  return fs.readFileSync(filePath, 'utf8');
}
