import type { Metadata } from "next";
// --- FONT IMPORTS ---
// Importing Inter for body and Poppins for headings from Google Fonts.
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import dynamic from "next/dynamic";

// Dynamically import components to prevent module loading issues
const Navbar = dynamic(() => import("@/components/Navbar"), {
  ssr: true,
  loading: () => <div>Loading...</div>
});
const Footer = dynamic(() => import("@/components/Footer"), {
  ssr: true,
  loading: () => <div>Loading...</div>
});
const WhatsAppButton = dynamic(() => import("@/components/WhatsAppButton"), {
  ssr: false,
  loading: () => null
});

// --- FONT SETUP ---
const inter = Inter({ 
  subsets: ["latin"], 
  variable: '--font-inter', // CSS variable for body font
  display: 'swap',
});

const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins', // CSS variable for heading font
  display: 'swap',
});

export const metadata: Metadata = {
  title: "New OM Driving School - Learn to Drive with Confidence",
  description: "Join New OM Driving School for professional driving lessons for 2-wheelers and 4-wheelers. We also offer services for license renewal, RRC, vehicle services, and insurance.",
  keywords: "driving school, driving lessons, learn to drive, car training, two wheeler training, license renewal, RRC, vehicle insurance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Applying the font variables to the html tag for global access
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
