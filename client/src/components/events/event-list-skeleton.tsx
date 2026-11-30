import Skeleton from "../feedback/skeleton";

export default function EventListSkeleton() {
  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">Loading events</span>
      <Skeleton className="h-28" />
      <Skeleton className="h-28" />
    </div>
  );
}
