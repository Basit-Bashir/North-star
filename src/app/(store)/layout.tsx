import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieConsent from "@/components/layout/CookieConsent";
import BackToTop from "@/components/ui/BackToTop";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a 
        href="#main" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] bg-hp-blue text-white font-bold px-4 py-2 rounded-md shadow-lg"
      >
        Skip to main content
      </a>
      <Header />
      <main className="flex-1" id="main">{children}</main>
      <Footer />
      <CookieConsent />
      <BackToTop />
    </>
  );
}
