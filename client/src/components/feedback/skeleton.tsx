export default function Skeleton({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-[22px] bg-surface motion-safe:animate-pulse ${className}`}
    />
  );
}
