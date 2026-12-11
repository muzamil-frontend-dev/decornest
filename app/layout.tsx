import "@/app/ui/global.css";
import { inter } from "@/app/ui/fonts";
import Header from "@/app/ui/Header";
import Footer from "@/app/ui/Footer";
import { CartProvider } from "@/lib/store/cartStore";
import { AuthProvider } from "@/lib/store/authStore";
import { WishlistProvider } from "@/lib/store/wishlistStore";
import { siteMetadata } from "./metadata";
import type { Metadata } from "next";

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <AuthProvider>
          <WishlistProvider>
            <CartProvider>
              <Header />
              {children}
              <Footer />
            </CartProvider>
          </WishlistProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
