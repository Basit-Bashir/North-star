"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { TextInput, Button, ActionIcon } from "@mantine/core";
import { useCartStore } from "@/lib/store/cart";
import { IconTrash, IconChevronLeft, IconPlus, IconMinus, IconShieldCheck, IconRefresh, IconCheck, IconTag, IconCreditCard, IconLock } from "@tabler/icons-react";
import toast from "react-hot-toast";
import { products } from "@/lib/data/products";
import ProductCard from "@/components/ui/ProductCard";

export default function CartClient() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();
  
  // To avoid hydration mismatch resulting from Zustand mapping locally
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const [coupon, setCoupon] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);

  const handleApplyCoupon = () => {
    if (coupon.toUpperCase() === "HP2025") {
      setDiscountApplied(true);
      toast.success("Coupon HP2025 applied! 10% Off.", {
        style: { background: "#0096D6", color: "#fff", borderRadius: "12px", fontSize: "14px" },
        icon: <IconCheck size={20} className="text-white bg-green-500 rounded-full p-0.5" />
      });
    } else {
      toast.error("Invalid coupon code");
      setDiscountApplied(false);
    }
  };

  if (!mounted) return <div className="min-h-screen bg-hp-light-gray" />;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discount = discountApplied ? subtotal * 0.10 : 0;
  // 18% GST calculated on the discounted amount
  const gst = (subtotal - discount) * 0.18;
  const total = (subtotal - discount) + gst;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-hp-light-gray flex items-center justify-center py-20 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-gray-100 shadow-sm p-10 flex flex-col items-center text-center">
          <div className="w-40 h-40 mb-8 relative">
            {/* SVG HP Illustration Box Placeholder */}
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
              <rect x="25" y="40" width="50" height="45" rx="4" fill="#0096D6" opacity="0.1"/>
              <path d="M25 44C25 41.7909 26.7909 40 29 40H71C73.2091 40 75 41.7909 75 44V48H25V44Z" fill="#0096D6"/>
              <path d="M50 48L50 85M25 50L45 60M75 50L55 60" stroke="white" strokeWidth="2" opacity="0.5"/>
              <path d="M35 25C35 25 40 15 50 15C60 15 65 25 65 25" stroke="#0096D6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 className="text-2xl font-black text-hp-navy mb-3">Your cart is empty</h2>
          <p className="text-hp-gray mb-8 leading-relaxed">Looks like you haven't added anything to your cart yet. Explore our latest products and deals!</p>
          <Button component={Link} href="/products" size="lg" radius="xl" color="#0096D6" className="w-full font-bold shadow-lg shadow-hp-blue/20">
            Start Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-hp-light-gray/30 pb-24">
      <div className="bg-white border-b border-gray-100 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-black text-hp-navy">Your Cart</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* L: Cart Items Array (65%) */}
          <div className="lg:w-[65%] flex flex-col gap-4">
            <Link href="/products" className="flex items-center gap-2 text-sm font-bold text-hp-blue hover:text-hp-navy transition-colors mb-2 w-max">
              <IconChevronLeft size={16} /> Continue Shopping
            </Link>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="hidden sm:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-100 text-xs font-bold text-hp-gray uppercase tracking-widest">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              <div className="flex flex-col">
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div 
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-center px-4 sm:px-6 py-6 border-b border-gray-100 last:border-0 relative group"
                    >
                      {/* Product Overview */}
                      <div className="sm:col-span-6 flex items-center gap-4">
                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden shrink-0">
                          <Image src={item.product.image} alt={item.product.name} fill className="object-cover p-2" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-hp-gray uppercase tracking-wider mb-1">{item.product.category}</span>
                          <Link href={`/products/${item.product.slug}`} className="font-bold text-hp-navy sm:text-lg hover:text-hp-blue transition-colors line-clamp-2 leading-tight">
                            {item.product.name}
                          </Link>
                          {/* Variant Line */}
                          {item.product.specs && item.product.specs[0] && (
                            <span className="text-sm text-gray-500 mt-1">{item.product.specs[0].value}</span>
                          )}
                        </div>
                      </div>

                      {/* Price Matrix */}
                      <div className="hidden sm:block col-span-2 text-center font-bold text-hp-dark">
                        ₹{item.product.price.toLocaleString("en-IN")}
                      </div>

                      {/* Quantity Modifier */}
                      <div className="sm:col-span-2 flex items-center justify-between sm:justify-center">
                        <div className="sm:hidden font-bold text-hp-dark">₹{item.product.price.toLocaleString("en-IN")}</div>
                        
                        <div className="flex items-center bg-white border border-gray-200 rounded-lg shadow-sm">
                          <button onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))} className="p-2 text-gray-500 hover:text-hp-blue transition-colors"><IconMinus size={14} /></button>
                          <span className="w-8 text-center font-bold text-sm select-none">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-2 text-gray-500 hover:text-hp-blue transition-colors"><IconPlus size={14} /></button>
                        </div>
                      </div>

                      {/* Total & Action */}
                      <div className="sm:col-span-2 flex items-center justify-between sm:justify-end">
                        <motion.div 
                          key={item.quantity * item.product.price}
                          initial={{ scale: 1.1, color: "#0096D6" }}
                          animate={{ scale: 1, color: "#002D72" }}
                          className="font-black text-hp-navy text-lg sm:text-right w-full"
                        >
                          ₹{(item.quantity * item.product.price).toLocaleString("en-IN")}
                        </motion.div>
                      </div>

                      {/* Trash Absolute Desktop, Inline Mobile */}
                      <div className="absolute top-4 right-4 sm:top-1/2 sm:-translate-y-1/2 sm:right-6 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                         <ActionIcon variant="subtle" color="red" radius="xl" onClick={() => removeItem(item.product.id)}>
                            <IconTrash size={18} stroke={2} />
                         </ActionIcon>
                      </div>

                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* R: Sticky Order Summary (35%) */}
          <div className="lg:w-[35%] relative">
            <div className="sticky top-28 bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 flex flex-col gap-6">
              <h2 className="text-xl font-black text-hp-navy border-b border-gray-100 pb-4">Order Summary</h2>

              <div className="flex gap-2">
                <TextInput 
                  value={coupon} 
                  onChange={(e) => setCoupon(e.target.value)} 
                  placeholder="Enter coupon code" 
                  radius="md" 
                  className="flex-1" 
                  leftSection={<IconTag size={16} />}
                />
                <Button onClick={handleApplyCoupon} color="gray" variant="light" radius="md">Apply</Button>
              </div>

              {discountApplied && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="flex items-center gap-2 text-xs font-bold text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                  <IconCheck size={16} /> Coupon applied successfully!
                </motion.div>
              )}

              <div className="flex flex-col gap-4 py-4 border-y border-gray-100">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-hp-gray font-semibold">Subtotal</span>
                  <span className="text-hp-dark font-bold">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                
                {discountApplied && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-hp-gray font-semibold">Discount (10%)</span>
                    <span className="text-hp-blue font-bold">-₹{discount.toLocaleString("en-IN")}</span>
                  </div>
                )}

                <div className="flex justify-between items-center text-sm">
                  <span className="text-hp-gray font-semibold">Shipping</span>
                  <span className="text-green-600 font-bold uppercase">Free</span>
                </div>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-hp-gray font-semibold text-xs text-gray-500">Estimated GST (18%)</span>
                  <span className="text-hp-dark font-bold">₹{gst.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-2">
                <span className="text-hp-navy font-bold text-lg">Total</span>
                <motion.div 
                   key={total}
                   initial={{ scale: 1.1 }}
                   animate={{ scale: 1 }}
                   className="text-3xl font-black text-hp-navy"
                >
                  ₹{total.toLocaleString("en-IN")}
                </motion.div>
              </div>

              <Button component={Link} href="/checkout" size="xl" radius="md" color="#0096D6" className="w-full font-bold shadow-lg shadow-hp-blue/20 hover:-translate-y-0.5 transition-transform">
                Proceed to Checkout
              </Button>

              <div className="flex flex-col gap-4 mt-2">
                <div className="flex justify-center gap-3">
                  <div className="flex flex-col items-center gap-1"><IconLock size={20} className="text-gray-400" /><span className="text-[10px] uppercase font-bold text-gray-400">SSL Secured</span></div>
                  <div className="w-px h-8 bg-gray-100"></div>
                  <div className="flex flex-col items-center gap-1"><IconRefresh size={20} className="text-gray-400" /><span className="text-[10px] uppercase font-bold text-gray-400">Easy Returns</span></div>
                  <div className="w-px h-8 bg-gray-100"></div>
                  <div className="flex flex-col items-center gap-1"><IconShieldCheck size={20} className="text-gray-400" /><span className="text-[10px] uppercase font-bold text-gray-400">Genuine HP</span></div>
                </div>

                {/* Simulated Payment Badging */}
                <div className="p-3 bg-gray-50 rounded-xl flex items-center justify-center gap-2 border border-gray-100">
                  <IconCreditCard size={16} className="text-hp-navy" />
                  <span className="text-[11px] font-bold text-hp-gray tracking-wide">VISA • MASTERCARD • UPI • EMI</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* ── Frequently Bought Together ───────────────────────────────── */}
        <div className="mt-20">
          <h2 className="text-2xl font-black text-hp-navy mb-6 border-b border-gray-100 pb-4">Frequently Bought Together</h2>
          <div className="flex overflow-x-auto gap-6 pb-8 scrollbar-hide snap-x">
             {products.filter(p => p.category === 'accessories').slice(0, 4).map((p, i) => (
               <div key={p.id} className="w-[85vw] sm:w-[350px] shrink-0 snap-center">
                 <ProductCard product={p} index={i} />
               </div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
}
