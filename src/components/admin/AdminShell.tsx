"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useI18n } from "@/components/LanguageProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { logoutAction } from "@/actions/admin";

export default function AdminShell({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const nav = [
    {
      href: "/admin",
      label: t.admin.dashboard,
      icon: <path d="M4 13h7V4H4v9zm0 7h7v-5H4v5zm9 0h7v-9h-7v9zm0-16v5h7V4h-7z" />,
    },
    {
      href: "/admin/products",
      label: t.admin.products,
      icon: <path d="M3 7l9-4 9 4-9 4-9-4zm0 5l9 4 9-4M3 17l9 4 9-4" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinejoin="round" />,
    },
    {
      href: "/admin/orders",
      label: t.admin.orders,
      icon: <path d="M5 4h14l-1 16H6L5 4zm3 4h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />,
    },
  ];

  const handleLogout = async () => {
    await logoutAction();
    router.push("/admin/login");
    router.refresh();
  };

  const SidebarContent = () => (
    <>
      <Link href="/admin" className="flex items-center gap-2 px-2 pb-6">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-volt text-ink">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 14h18l1 3H2l1-3zM3 14c0-4.5 4-8 9-8s9 3.5 9 8" />
          </svg>
        </span>
        <span className="display text-xl text-bone">
          {t.common.brand}
          <span className="ms-1 text-volt">·</span>
          <span className="ms-1 text-xs font-sans font-normal not-italic text-muted">
            {t.admin.title}
          </span>
        </span>
      </Link>

      <nav className="flex flex-col gap-1">
        {nav.map((n) => {
          const active =
            n.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-volt text-ink"
                  : "text-muted hover:bg-ink-card hover:text-bone"
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"}>
                {n.icon}
              </svg>
              {n.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-1 pt-6">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition hover:bg-ink-card hover:text-bone"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M9 21V12h6v9M3 10l9-7 9 7v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
          {t.admin.backToStore}
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition hover:bg-red-500/10 hover:text-red-400"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t.admin.logout}
        </button>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen">
      {/* desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-e border-ink-line bg-ink-soft p-4 lg:flex">
        <SidebarContent />
      </aside>

      {/* mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 start-0 flex w-64 flex-col border-e border-ink-line bg-ink-soft p-4">
            <SidebarContent />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-ink-line bg-ink/85 px-4 backdrop-blur-xl">
          <button
            onClick={() => setOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-ink-line text-bone lg:hidden"
            aria-label="menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
          <div className="hidden lg:block" />
          <LanguageSwitcher />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
