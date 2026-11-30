import { type ReactNode, useEffect, useId, useRef, useState } from 'react';

type Props = {
  caption: string;
  store: boolean;
  compact?: boolean;
};

export default function PostCaption({ caption, store, compact = false }: Props) {
  const captionId = useId();
  const captionRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const element = captionRef.current;
    if (!compact || expanded || !element) return;

    const observer = new ResizeObserver(() => {
      setOverflows(element.scrollHeight > element.clientHeight);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [caption, compact, expanded]);

  const parts: ReactNode[] = [];
  let cursor = 0;

  for (const match of caption.matchAll(/(^|[^\w@.])(@[A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)*)/g)) {
    const start = match.index + match[1].length;
    const mention = match[2];

    parts.push(caption.slice(cursor, start));
    parts.push(
      <span
        key={start}
        className={store ? 'text-foreground underline underline-offset-2' : 'text-blue'}
      >
        {mention}
      </span>,
    );
    cursor = start + mention.length;
  }

  parts.push(caption.slice(cursor));

  return (
    <>
      <p
        id={captionId}
        ref={captionRef}
        className={`text-base font-medium leading-snug break-words whitespace-pre-wrap ${compact && !expanded ? 'line-clamp-3' : ''}`}
      >
        {parts}
      </p>
      {compact && (overflows || expanded) && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={captionId}
          onClick={() => setExpanded(!expanded)}
          className="mt-1 text-sm font-medium underline underline-offset-2"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </>
  );
}
