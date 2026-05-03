
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { MockStoreProvider } from "@/hooks/use-mock-store";

export const metadata: Metadata = {
  title: 'CloudTab | Sustainable Event Management & Tabulation',
  description: 'Blockchain-integrated tabulation and sustainable event management system.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Source+Code+Pro:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-accent selection:text-accent-foreground">
        <MockStoreProvider>
          {children}
          <Toaster />
        </MockStoreProvider>
      </body>
    </html>
  );
}
