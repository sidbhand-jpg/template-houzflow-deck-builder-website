import Header from "./Header";
import Footer from "./Footer";
import ChatWidget from "./ChatWidget";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
