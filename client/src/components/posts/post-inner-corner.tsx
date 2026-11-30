type PostInnerCornerProps = {
  corner: 'left-top' | 'right-bottom';
  className: string;
};

export default function PostInnerCorner({ corner, className }: PostInnerCornerProps) {
  const center = corner === 'left-top' ? 'bottom right' : 'top left';

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute size-4 ${className}`}
      style={{
        background: `radial-gradient(circle farthest-side at ${center}, transparent 94%, var(--post-card-surface) 100%)`,
      }}
    />
  );
}
