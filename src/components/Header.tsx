"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useLanguage } from "@/lib/i18n/context";
import type { MessageKey } from "@/lib/i18n/messages";

const links: { href: string; key: MessageKey }[] = [
  { href: "/", key: "navHome" },
  { href: "/about", key: "navAbout" },
  { href: "/events", key: "navEvents" },
  { href: "/board", key: "navBoard" },
  { href: "/join", key: "navJoin" },
  { href: "/directory", key: "navDirectory" },
];

export function Header() {
  const { tx, toggleLocale, locale } = useLanguage();
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zju-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image
            src="/images/zjuaa-atlanta-logo.jpg"
            alt={tx("siteName")}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
            priority
          />
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-zju-navy sm:text-base">
              {tx("siteName")}
            </span>
            <span className="block truncate text-xs text-zju-muted">
              {tx("shortName")}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3 py-1.5 text-sm ${
                pathname === link.href
                  ? "bg-zju-sky font-medium text-zju-navy"
                  : "text-zju-ink hover:bg-zju-sky"
              }`}
            >
              {tx(link.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="rounded-full border border-zju-line px-3 py-1.5 text-sm text-zju-navy hover:bg-zju-sky"
            aria-label={locale === "zh" ? "Switch to English" : "切换到中文"}
          >
            {tx("langToggle")}
          </button>
          {user ? (
            <>
              <Link
                href="/profile"
                className="hidden rounded-full px-3 py-1.5 text-sm text-zju-navy hover:bg-zju-sky sm:inline"
              >
                {tx("navProfile")}
              </Link>
              <button
                type="button"
                onClick={() => void signOut()}
                className="hidden rounded-full bg-zju-navy px-3 py-1.5 text-sm text-white sm:inline"
              >
                {tx("navSignOut")}
              </button>
            </>
          ) : (
            <Link
              href="/signin"
              className="hidden rounded-full bg-zju-navy px-3 py-1.5 text-sm text-white sm:inline"
            >
              {tx("navSignIn")}
            </Link>
          )}
          <button
            type="button"
            className="rounded-md border border-zju-line px-3 py-1.5 text-sm lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
          >
            {open ? tx("closeMenu") : tx("menu")}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-zju-line bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm hover:bg-zju-sky"
              >
                {tx(link.key)}
              </Link>
            ))}
            {user ? (
              <>
                <Link
                  href="/profile"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2 text-sm hover:bg-zju-sky"
                >
                  {tx("navProfile")}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    void signOut();
                  }}
                  className="rounded-md px-3 py-2 text-left text-sm hover:bg-zju-sky"
                >
                  {tx("navSignOut")}
                </button>
              </>
            ) : (
              <Link
                href="/signin"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm hover:bg-zju-sky"
              >
                {tx("navSignIn")}
              </Link>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
