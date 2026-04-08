import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'Interactive Calendar - Frontend Challenge',
  description: 'A polished, interactive React/Next.js calendar component with date range selection and notes integration',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#667eea" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
