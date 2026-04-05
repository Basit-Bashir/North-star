import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import "@mantine/core/styles.css";
import { ColorSchemeScript, MantineProvider, createTheme } from "@mantine/core";
import { Toaster } from "react-hot-toast";
import { GlobalSearch } from "@/components/ui/GlobalSearch";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

const hpTheme = createTheme({
  primaryColor: "hp-blue",
  fontFamily: "'DM Sans', system-ui, sans-serif",
  defaultRadius: "lg",
  colors: {
    "hp-blue": [
      "#E8F4FB",
      "#CCEAF7",
      "#99D5EF",
      "#66C0E7",
      "#33ABDF",
      "#0096D6",
      "#0080B8",
      "#006A99",
      "#00547A",
      "#003E5C",
    ],
    "hp-navy": [
      "#E6EBF3",
      "#CCD6E7",
      "#99ADCF",
      "#6685B7",
      "#335C9F",
      "#002D72",
      "#002661",
      "#001F50",
      "#00183F",
      "#00112E",
    ],
    "hp-cyan": [
      "#E5F7FA",
      "#CCEFF5",
      "#99DFEB",
      "#66CFE1",
      "#33BFD7",
      "#00B4D8",
      "#009AB8",
      "#008099",
      "#006679",
      "#004C5A",
    ],
  },
  headings: {
    fontFamily: "'Space Grotesk', system-ui, sans-serif",
    fontWeight: "700",
  },
  components: {
    Button: {
      defaultProps: {
        radius: "xl",
      },
      styles: {
        root: {
          fontWeight: 600,
          transition: "all 0.2s ease",
        },
      },
    },
    TextInput: {
      defaultProps: {
        radius: "lg",
      },
    },
    Select: {
      defaultProps: {
        radius: "lg",
      },
    },
    Card: {
      defaultProps: {
        radius: "lg",
      },
    },
  },
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hp-store-demo.com"),
  title: {
    default: "HP Store | Official HP Online Shop for Laptops, Printers & Accessories",
    template: "%s | HP Store",
  },
  description:
    "Shop the official HP Store for the latest laptops, printers, monitors, and accessories. Free shipping, exclusive deals, and world-class customer support.",
  keywords: [
    "HP",
    "Hewlett-Packard",
    "laptops",
    "printers",
    "monitors",
    "accessories",
    "computers",
    "technology",
    "HP Store",
    "HP Official",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "HP Store",
    title: "HP Store | Official HP Online Shop",
    description:
      "Shop the official HP Store for the latest laptops, printers, monitors, and accessories.",
  },
  twitter: {
    card: "summary_large_image",
    title: "HP Store | Official HP Online Shop",
    description:
      "Shop the official HP Store for the latest laptops, printers, monitors, and accessories.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <head>
        <ColorSchemeScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([{
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "HP Official Store",
              url: "https://www.hp-store-demo.com",
              logo: "https://www.hp-store-demo.com/logo.png",
              sameAs: [
                "https://facebook.com/HP",
                "https://twitter.com/HP"
              ]
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              url: "https://www.hp-store-demo.com",
              name: "HP Store",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://www.hp-store-demo.com/products?search={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            }])
          }}
        />
      </head>
      <body className={`${dmSans.className} antialiased min-h-screen flex flex-col`}>
        <MantineProvider theme={hpTheme}>
          {children}
          <GlobalSearch />
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 3000,
              style: {
                borderRadius: "12px",
                padding: "12px 16px",
                fontSize: "14px",
              },
            }}
          />
        </MantineProvider>
      </body>
    </html>
  );
}
