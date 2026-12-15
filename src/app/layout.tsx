import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";

import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

// export const metadata: Metadata = {
//   title: "Drill Daily - Mentors Minds",
//   description: "Train your brain. 10 minutes a day.",
//   other: { "color-scheme": "light" },
// };

export const metadata: Metadata = {
  metadataBase: new URL("https://drilldaily.com"),
  title: {
    default: "Drill Daily - Mentors Minds",
    template: "%s | Drill Daily",
  },
  description: "Train your brain. 10 minutes a day.",
  openGraph: {
    siteName: "Drill Daily",
    type: "website",
    locale: "en_IN",
    images: ["/images/hero-section.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <Navbar />
          <main style={{ flex: 2 }}>{children}</main>
          <Footer />
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
