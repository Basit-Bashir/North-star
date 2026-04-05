"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Modal, Button, Badge } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconStar, IconStarFilled, IconShoppingCart, IconHeart, IconHeartFilled, IconEye, IconCheck } from "@tabler/icons-react";
import { Product } from "@/types";
import { useCartStore } from "@/lib/store/cart";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  index?: number;
  viewMode?: "grid" | "list";
}

const badgeColors: Record<string, string> = {
  "Best Seller": "bg-hp-blue text-white",
  New: "bg-hp-success text-white",
  Sale: "bg-hp-warning text-white",
  "Editor's Choice": "bg-hp-navy text-white",
  "Top Rated": "bg-hp-cyan text-white",
};

export default function ProductCard({ product, index = 0, viewMode = "grid" }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [wishlist, setWishlist] = useState(false);
  const [opened, { open, close }] = useDisclosure(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast.success(`${product.name} added to cart!`, {
      style: { background: "#002D72", color: "#fff", borderRadius: "12px", fontSize: "14px", fontWeight: "bold" },
      iconTheme: { primary: "#0096D6", secondary: "#fff" },
    });
  };

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlist(!wishlist);
  };

  const fullStars = Math.floor(product.rating);
  const hasHalfStar = product.rating % 1 >= 0.5;
  const specLine = product.specs?.slice(0, 3).map(s => s.value).join(" | ") || "";
  const isList = viewMode === "list";

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <>
      <Modal opened={opened} onClose={close} size="lg" centered radius="2xl" overlayProps={{ backgroundOpacity: 0.5, blur: 4 }}>
         <div className="flex flex-col sm:flex-row gap-6 p-2">
            <div className="sm:w-1/2 relative aspect-square bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden shrink-0 flex items-center justify-center">
               <Image src={product.image} alt={product.name} fill className="object-contain p-4" />
            </div>
            <div className="sm:w-1/2 flex flex-col justify-center">
               <span className="text-xs font-bold text-hp-gray uppercase tracking-widest mb-2">{product.category}</span>
               <h2 className="text-xl font-black text-hp-navy mb-2 leading-tight">{product.name}</h2>
               <div className="flex items-center gap-2 mb-4">
                 <div className="flex text-amber-400">
                   {[...Array(5)].map((_, i) => (
                     i < fullStars ? <IconStarFilled key={i} size={16} /> : <IconStar key={i} size={16} className="text-gray-300" />
                   ))}
                 </div>
                 <span className="text-sm font-semibold text-hp-gray hover:text-hp-blue cursor-pointer transition-colors">({product.reviewCount} Reviews)</span>
               </div>
               <div className="flex items-center gap-3 mb-6">
                 <span className="text-3xl font-black text-hp-navy">₹{product.price.toLocaleString("en-IN")}</span>
                 {product.originalPrice && <span className="text-lg font-semibold text-gray-400 line-through">₹{product.originalPrice.toLocaleString("en-IN")}</span>}
               </div>
               <motion.div whileTap={{ scale: 0.95 }}>
                 <Button onClick={handleAddToCart} size="lg" radius="md" color="#0096D6" className="w-full font-bold shadow-lg shadow-hp-blue/20 mb-3" leftSection={<IconShoppingCart size={20} />}>
                   Add to Cart
                 </Button>
               </motion.div>
               <Button component={Link} href={`/products/${product.slug}`} variant="light" color="gray" radius="md" className="font-bold">
                 View Full Details
               </Button>
            </div>
         </div>
      </Modal>

    <div className="perspective-1000">
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: -5 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -8, rotateX: 2, rotateY: 2, transition: { duration: 0.2 } }}
      layout
      className="h-full"
    >
      <Link href={`/products/${product.slug}`} className="group block h-full">
        <div className={cn(
          "relative bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-hp-lg hover:border-hp-blue/20 transition-all duration-300 h-full flex",
          isList ? "flex-col sm:flex-row" : "flex-col hover:-translate-y-1"
        )}>
          {/* Quick View & Wishlist Actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={toggleWishlist}
              className="p-2 bg-white rounded-full text-hp-gray hover:text-hp-blue shadow-md transition-colors"
            >
              {wishlist ? (
                <IconHeartFilled size={18} className="text-red-500" />
              ) : (
                <IconHeart size={18} />
              )}
            </button>
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); open(); }}
              className="p-2 bg-white rounded-full text-hp-gray hover:text-hp-blue shadow-md transition-colors"
            >
               <IconEye size={18} />
            </button>
          </div>

          {/* Image Container */}
          <div className={cn("relative bg-hp-light-gray overflow-hidden shrink-0", isList ? "w-full sm:w-1/3 aspect-[4/3] sm:aspect-square" : "w-full aspect-[4/3]")}>
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
              {product.badge && (
                <div className={cn("px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wide shadow-md uppercase", badgeColors[product.badge])}>
                  {product.badge}
                </div>
              )}
              {discountPercent > 0 && (
                <div className="px-2.5 py-1 bg-red-500 text-white text-[10px] font-bold rounded-lg shadow-md w-max">
                  -{discountPercent}%
                </div>
              )}
            </div>

            {/* Quick Add Button (Grid View only) */}
            {!isList && (
              <div className="absolute bottom-3 left-3 right-3 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 translate-y-0 sm:translate-y-2 sm:group-hover:translate-y-0 z-10">
                <button
                  onClick={handleAddToCart}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-hp-blue/90 backdrop-blur-md hover:bg-hp-navy text-white text-xs font-bold rounded-xl shadow-lg transition-all duration-300"
                >
                  <IconShoppingCart size={16} stroke={2} />
                  Add to Cart
                </button>
              </div>
            )}
          </div>

          {/* Content */}
          <div className={cn("flex flex-col flex-1 p-4 sm:p-5", isList && "justify-between")}>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-hp-gray mb-1.5">{product.category}</p>
              
              <h3 className={cn("font-bold text-hp-dark group-hover:text-hp-blue transition-colors duration-300 leading-snug mb-2 line-clamp-2", isList ? "text-lg sm:text-xl" : "text-sm sm:text-base")}>
                {product.name}
              </h3>

              {specLine && (
                <p className="text-xs text-hp-gray/80 line-clamp-1 mb-3">
                  {specLine}
                </p>
              )}

              {/* Rating */}
              <div className="flex items-center gap-1.5 mb-3">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>
                      {i < fullStars ? (
                        <IconStarFilled size={12} className="text-amber-400" />
                      ) : i === fullStars && hasHalfStar ? (
                        <IconStarFilled size={12} className="text-amber-300" />
                      ) : (
                        <IconStar size={12} className="text-gray-200" stroke={1.5} />
                      )}
                    </span>
                  ))}
                </div>
                <span className="text-[11px] font-medium text-hp-gray">({product.reviewCount})</span>
              </div>
            </div>

            <div className={cn("flex items-end justify-between", isList && "mt-4")}>
              {/* Price */}
              <div className="flex flex-col">
                {product.originalPrice && (
                  <span className="text-xs text-hp-gray line-through decoration-red-500/50">
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
                <span className="text-lg sm:text-xl font-black text-hp-navy">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
              </div>

              {/* Add to Cart (List View only) */}
              {isList && (
                <button
                  onClick={handleAddToCart}
                  className="flex items-center gap-2 px-5 py-2.5 bg-hp-light-blue hover:bg-hp-blue text-hp-blue hover:text-white text-sm font-bold rounded-xl transition-all duration-300"
                >
                  <IconShoppingCart size={18} stroke={2} />
                  <span className="hidden sm:inline">Add to Cart</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </Link>
      </motion.div>
    </div>
    </>
  );
}
