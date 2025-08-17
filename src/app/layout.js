import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll"; // ✅ Fixed typo
import Navbar from "@/components/wrapercomponent/Navbar";
import Footer from "@/components/wrapercomponent/Footer";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "India Discovery Project", // Maine title bhi update kar diya hai
  description: "Explore the incredible diversity of India.", // Aur description bhi
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
        <head>
        {/* YEH LINE ADD KARNI HAI */}
        <link 
          href="https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css" 
          rel="stylesheet" 
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
           <SmoothScroll />
        <Navbar /> {/* Step 3: Navbar ko yahan rakhein */}
        <main>{children}</main> {/* Step 4: Children ko main tag mein rakhein */}
        <Footer /> {/* Step 5: Footer ko yahan rakhein */}
      </body>
    </html>
  );
}