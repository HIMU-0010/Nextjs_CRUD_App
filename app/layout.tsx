 import type { Metadata } from "next";
  import "./globals.css";
  import { Navbar } from "@/components/layout/navbar";

  export const metadata: Metadata = {
    title: "Products CRUD - BitechX",
    description: "Full-stack products management application",
  };

  export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html lang="en">
        <body className="font-sans antialiased">
          <Navbar />
          <main>
            {children}
          </main>
        </body>
      </html>
    );
  }