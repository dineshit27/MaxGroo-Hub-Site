'use client';

import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export interface ReelItem {
  id: string;
  type: 'image' | 'video';
  src: string;
}

interface ReelProps {
  items: ReelItem[];
  rows?: number;
  repeat?: number;
  pauseOnHover?: boolean;
  applyMask?: boolean;
  duration?: number;
  direction?: 'alternate' | 'forward' | 'reverse';
  className?: string;
}

const ReelCard = ({ src, type }: { src: string; type: 'image' | 'video' }) => (
  <Card className='h-40 w-64 shrink-0 overflow-hidden p-0 shadow-lg shadow-black/10'>
    <CardContent className='h-full w-full p-0'>
      {type === 'image' ? (
        <img src={src} alt='' className='h-full w-full object-cover' />
      ) : (
        <video
          src={src}
          muted
          loop
          playsInline
          autoPlay
          className='h-full w-full object-cover'
        />
      )}
    </CardContent>
  </Card>
);

function ReelRow({
  items,
  reverse,
  pauseOnHover,
  duration,
  applyMask,
}: {
  items: ReelItem[];
  reverse: boolean;
  pauseOnHover: boolean;
  duration: number;
  applyMask: boolean;
}) {
  const track = (
    <div
      className={cn(
        'flex w-max shrink-0 gap-4 animate-marquee-left',
        reverse && 'animate-marquee-right',
        pauseOnHover && 'group-hover:[animation-play-state:paused]',
      )}
      style={{ '--duration': `${duration}s` } as React.CSSProperties}
    >
      {items.map((item) => (
        <ReelCard key={item.id} src={item.src} type={item.type} />
      ))}
      {items.map((item) => (
        <ReelCard key={`${item.id}-dup`} src={item.src} type={item.type} />
      ))}
    </div>
  );

  return (
    <div className='group relative flex h-full w-full overflow-hidden'>
      {track}
      {applyMask && (
        <div className='pointer-events-none absolute inset-0 z-10 h-full w-full bg-linear-to-r from-background via-transparent to-background' />
      )}
    </div>
  );
}

export function Reel({
  items,
  rows = 3,
  pauseOnHover = true,
  applyMask = true,
  duration = 30,
  direction = 'alternate',
  className,
}: ReelProps) {
  return (
    <div className={cn('flex w-full flex-col gap-4 overflow-hidden', className)}>
      {Array.from({ length: rows }).map((_, index) => {
        const reverse =
          direction === 'forward'
            ? false
            : direction === 'reverse'
              ? true
              : index % 2 !== 0;

        return (
          <div key={`reel-row-${index}`} className='h-40'>
            <ReelRow
              items={items}
              reverse={reverse}
              pauseOnHover={pauseOnHover}
              duration={duration}
              applyMask={applyMask}
            />
          </div>
        );
      })}
    </div>
  );
}
