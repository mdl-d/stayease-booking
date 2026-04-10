import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ToastContainer } from "./ui/Toast";

interface LayoutProps {
  children: ReactNode;
  fullWidth?: boolean;
}

export function Layout({ children, fullWidth = false }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main
        className={fullWidth ? "flex-1" : "flex-1 container mx-auto px-4 py-8"}
      >
        {children}
      </main>
      <Footer />
      <ToastContainer />
    </div>
  );
}
