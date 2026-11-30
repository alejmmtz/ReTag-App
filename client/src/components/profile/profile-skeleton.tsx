import Skeleton from "../feedback/skeleton";

export default function ProfileSkeleton() {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-lg bg-background px-8 pb-32 pt-22 page-enter">
      <div role="status">
        <span className="sr-only">Loading profile</span>
        <Skeleton className="mx-auto size-52 rounded-full!" />
        <Skeleton className="mx-auto mt-8 h-6 w-40" />
        <Skeleton className="mx-auto mt-2 h-5 w-24" />
        <Skeleton className="mx-auto mt-4 h-12 w-32" />
        <div className="mt-8 grid grid-cols-3 gap-4">
          <Skeleton className="h-10" />
          <Skeleton className="h-10" />
          <Skeleton className="h-10" />
        </div>
        <Skeleton className="mt-8 h-16" />
        <div className="mt-6 grid grid-cols-2 items-start gap-6">
          <Skeleton className="aspect-[3/4]" />
          <Skeleton className="aspect-square" />
        </div>
      </div>
    </main>
  );
}
