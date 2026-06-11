import { Suspense } from 'react';
import PreviewApp from '@/components/PreviewApp';

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            height: '100vh',
            display: 'grid',
            placeItems: 'center',
            color: '#7b8a82',
          }}
        >
          Preview laden…
        </div>
      }
    >
      <PreviewApp />
    </Suspense>
  );
}
