import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Financial Dashboard",
  description: "Next.js Financial Dashboard Assignment",
};

export default function RootLayout({ children }:{ children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
