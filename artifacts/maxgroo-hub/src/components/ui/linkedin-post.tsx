import { Repeat2 } from 'lucide-react';
import type { JSX, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

type ReactionType = 'like' | 'celebrate' | 'support' | 'love' | 'insightful' | 'funny';

export interface LinkedInPostProps {
  data?: {
    author?: string;
    headline?: string;
    avatar?: string;
    content?: string;
    time?: string;
    image?: string;
    reactions?: string;
    topReactions?: ReactionType[];
    comments?: string;
    reposts?: string;
    postUrl?: string;
    repostUrl?: string;
  };
  appearance?: {
    maxLines?: number;
  };
}

function formatContent(content: string): ReactNode[] {
  const pattern = /(#\w+)|(https?:\/\/[^\s]+)/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match;
  while ((match = pattern.exec(content)) !== null) {
    if (match.index > lastIndex) parts.push(content.slice(lastIndex, match.index));
    const hashtag = match[1];
    const url = match[2];
    if (hashtag) {
      parts.push(
        <span key={match.index} className="font-semibold" style={{ color: '#0a66c2' }}>
          {hashtag}
        </span>
      );
    } else if (url) {
      parts.push(
        <a key={match.index} href={url} target="_blank" rel="noopener noreferrer"
          className="font-semibold hover:underline" style={{ color: '#0a66c2' }}>
          {url}
        </a>
      );
    }
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < content.length) parts.push(content.slice(lastIndex));
  return parts;
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const reactionIcons: Record<ReactionType, JSX.Element> = {
  like: (
    <svg viewBox="0 0 48 48" className="h-5 w-5">
      <circle cx="24" cy="24" r="22" fill="#378fe9" />
      <path d="M25.22 19.08H11.76A2.7 2.7 0 009 22a2.85 2.85 0 002.91 2.67h.5A2.43 2.43 0 0010 27.18a2.52 2.52 0 002.31 2.5 2.51 2.51 0 001.05 4.45 2.54 2.54 0 00-.19 1.87 2.69 2.69 0 002.66 2H23a11.51 11.51 0 002.8-.37l4.52-1.32c.27-.08 4.19 0 6 0 3.15-.12 4-14.57 0-14.57 0 0-1.45.05-1.73 0s-.46-.6-1.25-1.45l-.07-.09c-1.15-1.24-2.45-2.85-3.37-3.75-2.24-2.19-4.08-4.07-5.38-6.92-.73-1.62-.81-2.35-2.35-2.35a2.45 2.45 0 00-2.1 2.56 23.77 23.77 0 00.32 2.52 23.64 23.64 0 003.1 6.92" fill="#d0e8ff" fillRule="evenodd" />
      <path d="M25.22 19.08H11.76a2.76 2.76 0 00-2.76 3 2.84 2.84 0 002.92 2.64h.5a2.43 2.43 0 00-2.37 2.51 2.52 2.52 0 002.31 2.5h0a2.51 2.51 0 001.05 4.45 2.51 2.51 0 00-.24 1.82 2.69 2.69 0 002.66 2H23a12.08 12.08 0 002.8-.36l4.52-1.32c.27-.08 4.19 0 6 0 3.15-.12 4-14.57 0-14.57h-1.73c-.28 0-.46-.59-1.25-1.44l-.07-.09c-1.15-1.25-2.45-2.85-3.37-3.76-2.24-2.18-4.08-4.06-5.38-6.92-.73-1.61-.81-2.41-2.35-2.34a2.32 2.32 0 00-1.58.8 2.35 2.35 0 00-.52 1.71 23.45 23.45 0 00.32 2.52 23.32 23.32 0 003.1 6.89" fill="none" stroke="#004182" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  ),
  celebrate: (
    <svg viewBox="0 0 48 48" className="h-5 w-5">
      <circle cx="24" cy="24" r="22" fill="#6dae4f" />
      <path d="M45.57 31l-1.42-1.07s-.59-5.63-1.61-6.71a18.45 18.45 0 01-3.81-7.49c-.49-1.67-.83-2.26-2.33-2.29a2.29 2.29 0 00-2 2.52 17.11 17.11 0 00.21 2.25c.55 2.92 1.15 5.31 1.23 5.45L22.3 13.53c-1-.77-2.49-1.11-3.49.22s-.19 2.55.83 3.32l7.07 5.32L28.83 24l-11.32-8.53c-1-.77-2.49-1.11-3.48.22s-.2 2.55.82 3.32l7.07 5.32 4.25 3.19L17 20.6c-1-.76-2.48-1.11-3.48.22s-.19 2.56.82 3.32l7.08 5.33L25 32.13l-7.1-5.33c-1-.76-2.46-1.14-3.42.13a2.37 2.37 0 00.76 3.41l12.67 9.47c2.24 1.67 6.26 1.89 6.2 1.89a19.63 19.63 0 002.44 1.3 10.12 10.12 0 006.36-4 15 15 0 002.66-8z" fill="#ddf6d1" fillRule="evenodd" />
      <path d="M15.57 5.44l.7 3.12M25.49 9.25l-2.6 1.85M21.48 4.87l-1.9 5" fill="none" stroke="#165209" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  ),
  support: (
    <svg viewBox="0 0 48 48" className="h-5 w-5">
      <circle cx="24" cy="24" r="22" fill="#bba9d1" />
      <path d="M17.81 10.09a4.52 4.52 0 00-6.4-.08l-.07.08a4.7 4.7 0 000 6.58l7 7.07 7-7.08a4.71 4.71 0 000-6.57 4.5 4.5 0 00-6.46 0l-.52.52z" fill="#ecaa96" fillRule="evenodd" />
    </svg>
  ),
  love: (
    <svg viewBox="0 0 48 48" className="h-5 w-5">
      <circle cx="24" cy="24" r="22" fill="#df704d" />
      <path d="M23.08 14.6a8.21 8.21 0 00-11.66 0 8.35 8.35 0 000 11.76L24 39l12.58-12.64a8.35 8.35 0 000-11.75 8.13 8.13 0 00-11.63 0l-.94.9z" fill="#fff3f0" stroke="#77280c" fillRule="evenodd" />
    </svg>
  ),
  insightful: (
    <svg viewBox="0 0 48 48" className="h-5 w-5">
      <circle cx="24" cy="24" r="22" fill="#f5bb5c" />
      <path d="M26.58 41h-5a1.68 1.68 0 01-1.68-1.68v-4.2h8.4v4.2A1.69 1.69 0 0126.58 41z" fill="#ffe1b2" fillRule="evenodd" />
      <path d="M19.87 35.92v-.84a10 10 0 00-.48-3.08 10.08 10.08 0 00-1.62-2.51 10.23 10.23 0 01-3.77-7.8v-.05a10.08 10.08 0 1120.16 0 10.55 10.55 0 01-4 8l-.13.11a3.75 3.75 0 00-.57.62 5.43 5.43 0 00-.72 1.47 10.05 10.05 0 00-.47 3.22v.84" fill="#fcf0de" fillRule="evenodd" />
    </svg>
  ),
  funny: (
    <svg viewBox="0 0 48 48" className="h-5 w-5">
      <circle cx="24" cy="24" r="22" fill="#44bfd3" />
      <circle cx="24" cy="24" r="16" fill="#d5f9fe" stroke="#104e58" strokeWidth="1.8" />
      <path d="M31.59,26h-15.18c-.69,0-1.18,.76-.93,1.48,1.1,3.13,3.24,7.47,8.51,7.47s7.42-4.34,8.51-7.47c.25-.72-.24-1.48-.93-1.48z" fill="#2199ac" />
    </svg>
  ),
};

export function LinkedInPost({ data, appearance }: LinkedInPostProps) {
  if (!data) return null;
  const {
    author, headline, avatar, content, time, image,
    reactions, topReactions, comments, reposts, postUrl, repostUrl,
  } = data;
  const { maxLines = 3 } = appearance ?? {};
  const hasEngagement = reactions || comments || reposts;

  const [isExpanded, setIsExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const contentRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (el) setIsTruncated(el.scrollHeight > el.clientHeight);
  }, [content, maxLines]);

  return (
    <div className="rounded-xl border bg-card">
      <div className="p-4">
        <div className="flex gap-3">
          {avatar && (
            <div className="h-12 w-12 rounded-full bg-[#0A66C2] text-white flex items-center justify-center font-semibold shrink-0">
              {avatar}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div>
                {author && <p className="font-semibold text-sm">{author}</p>}
                {headline && <p className="text-xs text-muted-foreground line-clamp-1">{headline}</p>}
                {time && <p className="text-xs text-muted-foreground">{time}</p>}
              </div>
              {postUrl && (
                <a href={postUrl} target="_blank" rel="noopener noreferrer"
                  className="text-[#0A66C2] hover:text-[#004182] transition-colors" aria-label="View on LinkedIn">
                  <LinkedInIcon className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        </div>
        {content && (
          <div className="mt-3">
            <p
              ref={contentRef}
              className="text-sm whitespace-pre-wrap"
              style={!isExpanded ? {
                WebkitLineClamp: maxLines,
                display: '-webkit-box',
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              } : undefined}
            >
              {formatContent(content)}
            </p>
            {isTruncated && !isExpanded && (
              <button onClick={() => setIsExpanded(true)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                ...more
              </button>
            )}
          </div>
        )}
      </div>
      {image && (
        <div className="w-full">
          <img src={image} alt="Post image" className="w-full object-cover max-h-[400px]" />
        </div>
      )}
      {hasEngagement && (
        <div className="px-4 py-2 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            {topReactions && topReactions.length > 0 && (
              <div className="flex -space-x-1">
                {topReactions.slice(0, 3).map((type, idx) => (
                  <div key={type} className="ring-2 ring-card rounded-full" style={{ zIndex: 3 - idx }}>
                    {reactionIcons[type]}
                  </div>
                ))}
              </div>
            )}
            {reactions && <span className="ml-1">{reactions}</span>}
          </div>
          <div className="flex items-center gap-3">
            {comments && <span>{comments} comments</span>}
            {reposts && <span>{reposts} reposts</span>}
          </div>
        </div>
      )}
      {repostUrl && (
        <div className="px-4 py-2 border-t flex justify-end">
          <a href={repostUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 hover:bg-muted rounded-md transition-colors text-sm text-muted-foreground">
            <Repeat2 className="h-5 w-5" />
            <span>Repost</span>
          </a>
        </div>
      )}
    </div>
  );
}
