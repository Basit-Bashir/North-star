"use client";

import { Skeleton } from "@mantine/core";

export default function ProductsLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20 flex flex-col lg:flex-row gap-8">
      {/* Sidebar Skeleton */}
      <div className="hidden lg:block w-72 shrink-0">
        <Skeleton height={500} radius="xl" animate />
      </div>
      
      {/* Grid skeleton */}
      <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Skeleton key={i} height={380} radius="2xl" animate />
        ))}
      </div>
    </div>
  );
}
