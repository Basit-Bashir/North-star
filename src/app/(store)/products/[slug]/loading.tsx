"use client";

import { Skeleton } from "@mantine/core";

export default function ProductDetailLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-12">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Gallery Image Box */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <Skeleton className="w-full aspect-[4/3]" radius="3xl" animate />
          <div className="flex gap-3">
             <Skeleton className="w-24 aspect-[4/3] shrink-0" radius="xl" animate />
             <Skeleton className="w-24 aspect-[4/3] shrink-0" radius="xl" animate />
             <Skeleton className="w-24 aspect-[4/3] shrink-0" radius="xl" animate />
          </div>
        </div>

        {/* Info Layout */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Skeleton height={60} radius="xl" width="80%" animate />
          <Skeleton height={20} radius="xl" width="40%" animate />
          
          <Skeleton height={40} radius="xl" width="60%" animate className="mt-4" />
          
          <div className="space-y-3 mt-4">
             <Skeleton height={15} radius="xl" animate />
             <Skeleton height={15} radius="xl" animate />
             <Skeleton height={15} radius="xl" width="70%" animate />
          </div>

          <Skeleton height={50} radius="xl" animate className="mt-8" />
          <Skeleton height={50} radius="xl" animate />
        </div>
      </div>
    </div>
  );
}
