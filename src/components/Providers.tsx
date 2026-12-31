"use client";

import { AuthProvider } from "@/lib/auth-context";
import { LanguageProvider } from "@/lib/i18n/context";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ModeBanner } from "./ModeBanner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <AuthProvider>
        <ModeBanner />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </AuthProvider>
    </LanguageProvider>
  );
}
