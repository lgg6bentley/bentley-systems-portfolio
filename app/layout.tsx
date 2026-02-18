import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Inter, JetBrains_Mono } from 'next/font/google';

// Professional, highly readable sans-serif for general text
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// The industry standard mono font for your "System" sections
const jetbrains = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata = {
  title: "Bentley Bond | Systems & AI Engineer",
  description: "Specializing in Agentic AI Architectures, FinTech Security, and Real-Time Distributed Systems.",
  icons: {
    icon: '/favicon.ico', // Make sure to add a favicon later!
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable} scroll-smooth`}>
      <body className="bg-white text-zinc-900 antialiased selection:bg-cyan-100 selection:text-cyan-900">
        
        {/* Navigation Bar (Fixed) */}
        <Navbar />
        
        {/* The pt-16 (padding-top) matches the height of your fixed navbar 
            to ensure content starts exactly below the header.
        */}
        <main className="min-h-screen pt-16">
          {children}
        </main>
        
        <Footer />
      </body>
    </html>
  );
}
