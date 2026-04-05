import Link from "next/link";
import { IconLock } from "@tabler/icons-react";

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-hp-light-gray/50 flex flex-col">
      {/* Absolute Minimal Header for psychological funneling */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-hp-blue rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <span className="text-white font-serif italic font-bold text-xl tracking-tighter leading-none pr-1">hp</span>
            </div>
          </Link>
          <div className="flex items-center gap-1.5 text-hp-gray font-bold text-xs uppercase tracking-widest">
            <IconLock size={16} className="text-hp-blue" />
            Secure Checkout
          </div>
        </div>
      </header>
      
      {/* Form Content Rendering Box */}
      <main className="flex-1">
        {children}
      </main>

      {/* Subliminal Footer Assurances */}
      <footer className="bg-white border-t border-gray-100 py-6 mt-12">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-hp-gray">
            <p>© {new Date().getFullYear()} HP Development Company, L.P. All rights reserved.</p>
            <div className="flex gap-4">
              <span className="hover:text-hp-blue cursor-pointer">Privacy</span>
              <span className="hover:text-hp-blue cursor-pointer">Terms</span>
              <span className="hover:text-hp-blue cursor-pointer">Security</span>
            </div>
         </div>
      </footer>
    </div>
  );
}
