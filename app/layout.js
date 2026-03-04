import "./globals.css";
import GlobalUI from "../components/GlobalUI";

export const metadata = {
  title: "Yusran Rasendriya | Portfolio",
  description:
    "Portfolio website of Yusran Rasendriya — Informatics Student, Frontend Developer, and Web Security Enthusiast.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <GlobalUI />
        {children}
      </body>
    </html>
  );
}
