import "./globals.css";
import { Inter, Outfit } from "next/font/google";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-body",
  display: 'swap',
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  display: 'swap',
});

export const metadata = {
  title: "RPL 4 | SMKN 1 CILEGON",
  description: "Rekayasa Perangkat Lunak 4 SMKN 1 Cilegon. Kreatif, Inovatif, dan Berintegritas.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        {children}
      </body>
    </html>
  );
}
