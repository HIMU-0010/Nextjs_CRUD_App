import type { Metadata } from "next";
  import "./globals.css";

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
          {children}
        </body>
      </html>
    );
  }