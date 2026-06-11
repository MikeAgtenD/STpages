'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import FileTree from './FileTree';
import type { TreeNode } from '@/lib/pages';

type TreeResponse = {
  tree: TreeNode[];
  total: number;
  root: string;
};

export default function PreviewApp() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedSlug = searchParams.get('page');

  const [tree, setTree] = useState<TreeNode[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  useEffect(() => {
    fetch('/api/tree')
      .then(async (res) => {
        if (!res.ok) throw new Error('Kon bestandsstructuur niet laden');
        return res.json() as Promise<TreeResponse>;
      })
      .then((data) => {
        setTree(data.tree);
        setTotal(data.total);
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const selectPage = useCallback(
    (slug: string) => {
      router.push(`/?page=${encodeURIComponent(slug)}`);
    },
    [router],
  );

  const previewUrl = selectedSlug ? `/api/html/${selectedSlug}` : null;

  const viewportWidth = useMemo(() => {
    if (viewport === 'tablet') return 768;
    if (viewport === 'mobile') return 390;
    return '100%';
  }, [viewport]);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <aside
        style={{
          width: 320,
          minWidth: 280,
          borderRight: '1px solid #dde5e0',
          background: '#fff',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ padding: '20px 16px 12px', borderBottom: '1px solid #eef2ef' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: '#4CAF7C',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              SK
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>Skintense Pages</div>
              <div style={{ fontSize: 12, color: '#7b8a82' }}>Lokale HTML preview</div>
            </div>
          </div>
          <div style={{ fontSize: 12, color: '#4CAF7C', marginTop: 8 }}>
            {loading ? 'Laden…' : `${total} pagina's in /pages`}
          </div>
        </div>

        <div style={{ padding: '12px 16px' }}>
          <input
            type="search"
            placeholder="Zoek pagina…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: 8,
              border: '1px solid #dde5e0',
              background: '#f8faf9',
              outline: 'none',
            }}
          />
        </div>

        <div style={{ flex: 1, overflow: 'auto' }}>
          {error && (
            <div style={{ padding: 16, color: '#c2151d', fontSize: 14 }}>{error}</div>
          )}
          {!error && !loading && (
            <FileTree
              tree={tree}
              selectedSlug={selectedSlug}
              search={search}
              onSelect={selectPage}
            />
          )}
        </div>
      </aside>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 20px',
            background: '#fff',
            borderBottom: '1px solid #dde5e0',
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, color: '#7b8a82', marginBottom: 2 }}>Preview</div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {selectedSlug ? `pages/${selectedSlug}.html` : 'Selecteer een pagina links'}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            {(['desktop', 'tablet', 'mobile'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewport(mode)}
                style={{
                  padding: '6px 10px',
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 600,
                  background: viewport === mode ? '#4CAF7C' : '#eef2ef',
                  color: viewport === mode ? '#fff' : '#4a5a52',
                }}
              >
                {mode === 'desktop' ? 'Desktop' : mode === 'tablet' ? 'Tablet' : 'Mobiel'}
              </button>
            ))}
          </div>

          {previewUrl && (
            <a
              href={previewUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: '8px 12px',
                borderRadius: 6,
                background: '#eef8f3',
                color: '#237A4D',
                fontSize: 12,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Open in tab
            </a>
          )}
        </header>

        <div
          style={{
            flex: 1,
            overflow: 'auto',
            background: '#e8ecea',
            display: 'flex',
            justifyContent: 'center',
            padding: viewport === 'desktop' ? 0 : 24,
          }}
        >
          {!selectedSlug ? (
            <div
              style={{
                margin: 'auto',
                textAlign: 'center',
                color: '#7b8a82',
                maxWidth: 420,
                padding: 24,
              }}
            >
              <div style={{ fontSize: 48, marginBottom: 12 }}>📄</div>
              <h2 style={{ margin: '0 0 8px', color: '#2d3b34', fontWeight: 600 }}>
                Kies een HTML-pagina
              </h2>
              <p style={{ margin: 0, lineHeight: 1.6, fontSize: 14 }}>
                Blader door de mapstructuur in de sidebar en klik op een bestand om de
                volledige pagina te previewen.
              </p>
            </div>
          ) : (
            <div
              style={{
                width: viewportWidth,
                maxWidth: '100%',
                height: viewport === 'desktop' ? '100%' : 'calc(100vh - 120px)',
                background: '#fff',
                boxShadow: viewport === 'desktop' ? 'none' : '0 8px 32px rgba(0,0,0,.12)',
                borderRadius: viewport === 'desktop' ? 0 : 12,
                overflow: 'hidden',
              }}
            >
              <iframe
                key={selectedSlug}
                src={previewUrl!}
                title={`Preview ${selectedSlug}`}
                style={{ width: '100%', height: '100%', border: 'none', background: '#fff' }}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
