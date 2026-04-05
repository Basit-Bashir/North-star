"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export const HoverEffect = ({
  items,
  className,
}: {
  items: {
    title: string;
    description: string;
    link: string;
    image: string;
    count: number;
  }[];
  className?: string;
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 py-6 gap-4",
        className
      )}
    >
      {items.map((item, idx) => (
        <Link
          href={item.link}
          key={item.link}
          className="relative group block p-2 h-full w-full"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 h-full w-full bg-hp-blue/[0.8] block rounded-3xl"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { duration: 0.15 },
                }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>
          <div className="relative z-20 w-full h-full overflow-hidden bg-white border border-transparent group-hover:border-hp-blue rounded-2xl p-4 shadow-sm group-hover:shadow-xl transition-all">
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-hp-light-gray">
               <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="p-2">
              <h4 className="text-zinc-900 font-bold tracking-wide text-lg">{item.title}</h4>
              <p className="mt-1 text-zinc-500 tracking-wide leading-relaxed text-xs">
                {item.count} Products available
              </p>
              
              <div className="mt-4 flex items-center text-hp-blue font-semibold text-sm opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                Explore {item.title} →
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};
