'use client';

import { useMemo, useState } from 'react';
import type { TreeNode } from '@/lib/pages';

type Props = {
  tree: TreeNode[];
  selectedSlug: string | null;
  search: string;
  onSelect: (slug: string) => void;
};

function matchesSearch(node: TreeNode, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();

  if (node.type === 'file') {
    return node.name.toLowerCase().includes(q) || node.slug.toLowerCase().includes(q);
  }

  return (
    node.name.toLowerCase().includes(q) ||
    node.children.some((child) => matchesSearch(child, q))
  );
}

function filterTree(nodes: TreeNode[], query: string): TreeNode[] {
  if (!query) return nodes;

  return nodes
    .map((node) => {
      if (node.type === 'file') {
        return matchesSearch(node, query) ? node : null;
      }

      const children = filterTree(node.children, query);
      if (children.length > 0 || node.name.toLowerCase().includes(query.toLowerCase())) {
        return { ...node, children };
      }
      return null;
    })
    .filter(Boolean) as TreeNode[];
}

function FolderIcon({ open }: { open: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      {open ? (
        <path
          d="M2 4.5A1.5 1.5 0 0 1 3.5 3H6l1.2 1.5H12.5A1.5 1.5 0 0 1 14 6v6.5A1.5 1.5 0 0 1 12.5 14h-9A1.5 1.5 0 0 1 2 12.5V4.5Z"
          fill="#4CAF7C"
        />
      ) : (
        <path
          d="M2 4.5A1.5 1.5 0 0 1 3.5 3H6l1.2 1.5H12.5A1.5 1.5 0 0 1 14 6v6.5A1.5 1.5 0 0 1 12.5 14h-9A1.5 1.5 0 0 1 2 12.5V4.5Z"
          fill="#b8dfd0"
        />
      )}
    </svg>
  );
}

function FileIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M4 1.5h5.2L13 5.3V13.5A1.5 1.5 0 0 1 11.5 15h-7A1.5 1.5 0 0 1 3 13.5v-11A1.5 1.5 0 0 1 4.5 1H4Z"
        fill="#e8f5ef"
        stroke="#4CAF7C"
        strokeWidth="1"
      />
      <path d="M9 1.5V5h3.5" stroke="#4CAF7C" strokeWidth="1" />
    </svg>
  );
}

function TreeItem({
  node,
  depth,
  selectedSlug,
  onSelect,
  forceOpen,
}: {
  node: TreeNode;
  depth: number;
  selectedSlug: string | null;
  onSelect: (slug: string) => void;
  forceOpen?: boolean;
}) {
  const [open, setOpen] = useState(depth < 1);
  const isOpen = forceOpen || open;

  if (node.type === 'folder') {
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            width: '100%',
            padding: `6px 12px 6px ${12 + depth * 14}px`,
            textAlign: 'left',
            color: '#2d3b34',
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          <FolderIcon open={isOpen} />
          <span style={{ flex: 1 }}>{node.name}</span>
          <span style={{ fontSize: 11, color: '#7b8a82' }}>{node.children.length}</span>
        </button>
        {isOpen &&
          node.children.map((child) => (
            <TreeItem
              key={child.path}
              node={child}
              depth={depth + 1}
              selectedSlug={selectedSlug}
              onSelect={onSelect}
              forceOpen={forceOpen}
            />
          ))}
      </div>
    );
  }

  const active = selectedSlug === node.slug;

  return (
    <button
      type="button"
      onClick={() => onSelect(node.slug)}
      title={node.slug}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        width: '100%',
        padding: `7px 12px 7px ${12 + depth * 14}px`,
        textAlign: 'left',
        fontSize: 13,
        color: active ? '#fff' : '#3d4a44',
        background: active ? '#4CAF7C' : 'transparent',
        borderLeft: active ? '3px solid #237A4D' : '3px solid transparent',
      }}
    >
      <FileIcon />
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {node.name}
      </span>
    </button>
  );
}

export default function FileTree({ tree, selectedSlug, search, onSelect }: Props) {
  const filtered = useMemo(() => filterTree(tree, search.trim()), [tree, search]);
  const searching = search.trim().length > 0;

  if (filtered.length === 0) {
    return (
      <div style={{ padding: 24, color: '#7b8a82', fontSize: 14 }}>
        Geen pagina&apos;s gevonden voor &quot;{search}&quot;
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: 16 }}>
      {filtered.map((node) => (
        <TreeItem
          key={node.path}
          node={node}
          depth={0}
          selectedSlug={selectedSlug}
          onSelect={onSelect}
          forceOpen={searching}
        />
      ))}
    </div>
  );
}
