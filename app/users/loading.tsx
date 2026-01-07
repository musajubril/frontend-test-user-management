import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container mx-auto py-10 space-y-4">
      <Skeleton className="h-8 w-[200px]" />
      <div className="rounded-md border">
        <div className="border-b p-4 space-y-4">
          {/* Header */}
          <div className="flex justify-between">
            <Skeleton className="h-8 w-[250px]" />
          </div>
        </div>
        <div className="p-4 space-y-4">
          {/* Rows */}
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center space-x-4">
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
