import "./globals.css";

export const metadata = {
  title: "Yusran Rasendriya | Portfolio",
  description: "Portfolio website built with Next.js and TailwindCSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
