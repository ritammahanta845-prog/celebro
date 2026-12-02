
import "./globals.css";

export const metadata = {
  title: "CELEBRO | Every Celebration, Perfectly Planned.",
  description: "Discover and book premium event services with CELEBRO.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
