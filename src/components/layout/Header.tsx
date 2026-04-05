"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  IconShoppingCart,
  IconSearch,
  IconUser,
  IconHeart,
  IconChevronDown,
  IconDeviceLaptop,
  IconPrinter,
  IconDeviceDesktop,
  IconHeadphones,
  IconArrowRight
} from "@tabler/icons-react";
import { useCartStore } from "@/lib/store/cart";
import { Burger, Drawer, HoverCard, Group, UnstyledButton, Text, SimpleGrid, ThemeIcon, Divider } from "@mantine/core";
import { spotlight } from "@mantine/spotlight";

const mockCategories = [
  {
    icon: IconDeviceLaptop,
    title: 'Laptops',
    description: 'High-performance laptops for work and gaming',
    href: '/products?category=laptops'
  },
  {
    icon: IconPrinter,
    title: 'Printers',
    description: 'Reliable printers for home and office',
    href: '/products?category=printers'
  },
  {
    icon: IconDeviceDesktop,
    title: 'Monitors',
    description: 'Crisp displays for every need',
    href: '/products?category=monitors'
  },
  {
    icon: IconHeadphones,
    title: 'Accessories',
    description: 'Mice, keyboards, and audio equipment',
    href: '/products?category=accessories'
  },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const getTotalItems = useCartStore((s) => s.getTotalItems);
  const cartCount = mounted ? getTotalItems() : 0;

  // Pulse animation state
  const prevCartCountRef = useRef(cartCount);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (cartCount > prevCartCountRef.current) {
      setPulse(true);
      const timer = setTimeout(() => setPulse(false), 300);
      return () => clearTimeout(timer);
    }
    prevCartCountRef.current = cartCount;
  }, [cartCount]);

  return (
    <>
      {/* Announcement Bar */}
      <Link href="/products" className="block relative overflow-hidden bg-hp-navy">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="w-1/3 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
          />
        </div>
        <div className="text-white text-center py-2 px-4 text-xs sm:text-sm font-medium tracking-wide">
          <span className="hidden sm:inline">🚀 </span>
          Free shipping on orders over ₹500 · Use code{" "}
          <span className="font-bold text-hp-cyan">HP2025</span>
        </div>
      </Link>

      {/* Main Header */}
      <motion.header
        animate={{
          height: isScrolled ? 64 : 80,
          backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 1)",
          backdropFilter: isScrolled ? "blur(12px)" : "blur(0px)",
          boxShadow: isScrolled ? "0 4px 6px -1px rgba(0, 0, 0, 0.05)" : "none",
        }}
        transition={{ duration: 0.3 }}
        className="sticky top-0 z-50 flex items-center border-b border-gray-100/50"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                animate={{ scale: isScrolled ? 0.9 : 1 }}
                className="w-10 h-10 rounded-full bg-hp-blue flex items-center justify-center shadow-hp-sm group-hover:bg-hp-cyan transition-colors"
              >
                <p className="text-white font-bold text-xl tracking-tight">NS</p>
              </motion.div>
              <p className="text-black font-bold text-xl tracking-tight">North Star</p>

            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center justify-center gap-6">
              <Link href="/" className="text-sm font-semibold text-hp-dark hover:text-hp-blue transition-colors">
                Home
              </Link>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <HoverCard width={600} position="bottom" radius="md" shadow="lg" withinPortal>
                  <HoverCard.Target>
                    <a href="/products" className="flex items-top gap-1 text-sm font-semibold text-hp-dark hover:text-hp-blue transition-colors group">
                      Products
                      <IconChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
                    </a>
                  </HoverCard.Target>

                  <HoverCard.Dropdown style={{ overflow: 'hidden' }}>
                    <Group justify="space-between" px="md">
                      <Text fw={700} style={{ fontFamily: 'var(--font-inter)' }}>Categories</Text>
                      <Link href="/products" className="text-hp-blue text-sm font-medium flex items-center hover:underline">
                        View All <IconArrowRight size={14} className="ml-1" />
                      </Link>
                    </Group>

                    <Divider my="sm" />

                    <SimpleGrid cols={2} spacing={0}>
                      {mockCategories.map((item) => (
                        <Link href={item.href} key={item.title}>
                          <UnstyledButton className="w-full rounded-md p-3 hover:bg-hp-light-gray transition-colors">
                            <Group wrap="nowrap" align="flex-start">
                              <ThemeIcon size={34} variant="light" color="blue" radius="md">
                                <item.icon size={22} />
                              </ThemeIcon>
                              <div>
                                <Text size="sm" fw={600} style={{ fontFamily: 'var(--font-inter)', color: '#002D72' }}>
                                  {item.title}
                                </Text>
                                <Text size="xs" color="dimmed" style={{ fontFamily: 'var(--font-inter)' }}>
                                  {item.description}
                                </Text>
                              </div>
                            </Group>
                          </UnstyledButton>
                        </Link>
                      ))}
                    </SimpleGrid>
                  </HoverCard.Dropdown>
                </HoverCard>
              </div>

              <Link href="/products" className="text-sm font-semibold text-hp-dark hover:text-hp-blue transition-colors">
                Deals
              </Link>
              <Link href="/" className="text-sm font-semibold text-hp-dark hover:text-hp-blue transition-colors">
                Support
              </Link>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => spotlight.open()}
                className="p-2 sm:p-2.5 rounded-xl text-hp-gray hover:text-hp-blue hover:bg-hp-light-blue/50 transition-all duration-200"
                aria-label="Search"
              >
                <IconSearch size={22} stroke={1.5} />
              </button>

              <button
                className="hidden sm:flex p-2.5 rounded-xl text-hp-gray hover:text-hp-blue hover:bg-hp-light-blue/50 transition-all duration-200"
                aria-label="Wishlist"
              >
                <IconHeart size={22} stroke={1.5} />
              </button>

              <button
                className="hidden sm:flex p-2.5 rounded-xl text-hp-gray hover:text-hp-blue hover:bg-hp-light-blue/50 transition-all duration-200"
                aria-label="Account"
              >
                <IconUser size={22} stroke={1.5} />
              </button>

              <Link
                href="/cart"
                className="relative p-2 sm:p-2.5 rounded-xl text-hp-gray hover:text-hp-blue hover:bg-hp-light-blue/50 transition-all duration-200"
                aria-label="Cart"
              >
                <motion.div animate={{ scale: pulse ? 1.2 : 1 }} transition={{ duration: 0.15 }}>
                  <IconShoppingCart size={22} stroke={1.5} />
                </motion.div>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-[22px] h-[22px] bg-hp-blue text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-lg border-2 border-white"
                  >
                    {cartCount > 99 ? "99+" : cartCount}
                  </motion.span>
                )}
              </Link>

              {/* Mobile Burger */}
              <Burger
                opened={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((o) => !o)}
                className="lg:hidden ml-1"
                size="sm"
                color="#333333"
              />
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <Drawer
        opened={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        size="md"
        padding="md"
        title={
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-hp-blue flex items-center justify-center">
              <span className="text-white font-black text-sm tracking-tighter">hp</span>
            </div>
            <span className="text-hp-navy font-bold text-lg">Menu</span>
          </div>
        }
        styles={{
          header: { borderBottom: '1px solid #f3f4f6', paddingBottom: '16px' },
          title: { fontFamily: 'var(--font-inter)', fontWeight: 700 }
        }}
      >
        <div className="flex flex-col gap-2 mt-4">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-sm font-semibold text-hp-dark hover:bg-hp-light-gray rounded-lg">
            Home
          </Link>

          <div className="px-4 py-3">
            <Text size="sm" fw={700} c="dimmed" mb="sm" style={{ fontFamily: 'var(--font-inter)' }}>Shop Products</Text>
            <div className="flex flex-col gap-1 ml-2 border-l-2 border-gray-100 pl-4">
              {mockCategories.map((cat) => (
                <Link key={cat.title} href={cat.href} onClick={() => setMobileMenuOpen(false)} className="py-2 text-sm font-medium text-hp-dark hover:text-hp-blue flex items-center gap-3">
                  <cat.icon size={18} className="text-hp-gray" />
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-sm font-semibold text-hp-dark hover:bg-hp-light-gray rounded-lg">
            All Deals
          </Link>
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-sm font-semibold text-hp-dark hover:bg-hp-light-gray rounded-lg">
            Support
          </Link>
        </div>
      </Drawer>
    </>
  );
}
