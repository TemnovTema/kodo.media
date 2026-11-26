"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  demoSessionEvent,
  demoSessionStorageKey,
} from "@/lib/demo-session";
import { libraryFolders } from "@/lib/content";
import { SiteSearch } from "@/components/site-search";

const navGroups = [
  { label: "Сообщество", items: [
    { href: "/articles", label: "Статьи", description: "Материалы и опыт сообщества" },
    { href: "/blog", label: "Блог", description: "Заметки и посты участников" },
    { href: "/merch", label: "Магазин", description: "Вещи с характером KODO" },
  ] },
  { label: "Библиотека", items: libraryFolders.map(folder => ({
    href: `/library/folder/${folder.slug}`, label: folder.title, description: folder.kicker,
  })) },
  { label: "Инструменты", items: [
    { href: "/prompt-lab", label: "ПромтЛаб", description: "Подготовьте задачу для ИИ" },
    { href: "/tests", label: "Тесты", description: "Проверьте знания и подход к работе" },
  ] },
];

function HeaderNavigation({ mobile = false, onNavigate }: { mobile?: boolean; onNavigate?: () => void }) {
  const [open, setOpen] = useState<number | null>(null);
  const pathname = usePathname();
  return <nav aria-label={mobile ? "Мобильная навигация" : "Основная навигация"}
    className={mobile ? "kodo-navigation mobile" : "kodo-navigation"}
    onMouseLeave={() => { if (!mobile) setOpen(null); }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null); }}
    onKeyDown={event => { if (event.key === "Escape" && open !== null) {
      event.stopPropagation();
      event.currentTarget.querySelectorAll<HTMLButtonElement>("button.kodo-nav-trigger")[open]?.focus();
      setOpen(null);
    } }}>
    {navGroups.map((group, index) => <div key={group.label} className="kodo-nav-group"
      onMouseEnter={() => { if (!mobile) setOpen(index); }}>
      <button type="button" className="kodo-nav-trigger"
        aria-expanded={open === index} aria-controls={`kodo-nav-${mobile ? "mobile" : "desktop"}-${index}`}
        data-active={group.items.some(item => pathname.startsWith(item.href.split("#")[0]))}
        onClick={() => setOpen(open === index ? null : index)}>
        {group.label}<span aria-hidden="true">{open === index ? "−" : "+"}</span>
      </button>
      <div id={`kodo-nav-${mobile ? "mobile" : "desktop"}-${index}`} hidden={open !== index} className="kodo-nav-panel">
        <div className="kodo-nav-cards">
          {group.items.map((item) => <Link key={item.href} href={item.href} className="kodo-nav-trigger"
            onClick={() => { setOpen(null); onNavigate?.(); }}>
            {item.label}
          </Link>)}
        </div>
        {index === 1 && <Link className="kodo-nav-trigger" href="/library" onClick={() => { setOpen(null); onNavigate?.(); }}>Вся библиотека →</Link>}
      </div>
    </div>)}
  </nav>;
}

const authItem = { href: "/login", label: "Авторизироваться" };
const profileItem = { href: "/profile", label: "Профиль" };

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const accountItem = isAuthenticated ? profileItem : authItem;
  const accountActive = isActive(pathname, accountItem.href);

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
    window.requestAnimationFrame(() => menuToggleRef.current?.focus());
  };

  useEffect(() => {
    const syncSession = () => {
      setIsAuthenticated(
        window.localStorage.getItem(demoSessionStorageKey) === "active",
      );
    };

    syncSession();
    window.addEventListener(demoSessionEvent, syncSession);

    return () => window.removeEventListener(demoSessionEvent, syncSession);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const focusableSelector = "a[href], button:not([disabled]), input:not([disabled])";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.querySelector('[role="dialog"][aria-label="Поиск по сайту"]')) {
        closeMobileMenu();
      }
    };
    const keepFocusInMenu = (event: KeyboardEvent) => {
      if (event.key !== "Tab") {
        return;
      }

      const menu = mobileMenuRef.current;
      const focusable = menu
        ? Array.from(menu.querySelectorAll<HTMLElement>(focusableSelector))
        : [];

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;
      const focusOutsideMenu = !menu?.contains(activeElement);

      if (event.shiftKey && (activeElement === first || focusOutsideMenu)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (activeElement === last || focusOutsideMenu)) {
        event.preventDefault();
        first.focus();
      }
    };
    const focusCloseButton = window.requestAnimationFrame(() => {
      mobileMenuRef.current
        ?.querySelector<HTMLButtonElement>('button[aria-label="Закрыть меню"]')
        ?.focus();
    });

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("keydown", keepFocusInMenu);

    return () => {
      window.cancelAnimationFrame(focusCloseButton);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("keydown", keepFocusInMenu);
    };
  }, [isMenuOpen]);

  return (
    <header className="site-header relative z-20 bg-[var(--color-bg)]">
      <div
        className={`site-frame flex min-h-14 items-center justify-between py-2 md:hidden ${
          isMenuOpen ? "invisible" : ""
        }`}
      >
        <Link href="/" aria-label="KODO" className="group inline-flex items-center">
          {/* Use the raw PNG here to avoid the broken next/image fallback seen in the header. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logologo.png"
            alt=""
            width={1116}
            height={271}
            className="h-auto w-14"
            draggable="false"
          />
        </Link>
        <div className="flex items-center gap-1">
          <SiteSearch panelClassName="max-md:fixed max-md:left-4 max-md:right-4 max-md:top-16 max-md:w-auto" />
          <button
            ref={menuToggleRef}
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setIsMenuOpen((value) => !value)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-[var(--color-border)] px-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[var(--color-text)] transition-colors hover:border-[var(--color-border-strong)] hover:bg-[var(--color-panel-strong)]"
          >
            <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
            </span>
            <span className="sr-only">{isMenuOpen ? "Закрыть" : "Меню"}</span>
          </button>
        </div>
      </div>

      <div className="site-frame hidden grid-cols-1 gap-1.5 py-2 md:grid md:gap-2 md:py-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        <div className="flex min-h-10 items-center justify-between lg:min-h-0 lg:justify-start">
          <Link href="/" aria-label="KODO" className="group inline-flex items-center">
            {/* Use the raw PNG here to avoid the broken next/image fallback seen in the header. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logologo.png"
              alt=""
              width={1116}
              height={271}
              className="h-auto w-12 md:w-[72px]"
              draggable="false"
            />
          </Link>
          <div className="flex items-center gap-1 lg:hidden">
            <SiteSearch />
            <Link
              href={accountItem.href}
              aria-label={accountItem.label}
              className={`inline-flex min-h-10 items-center bg-[var(--color-brand-yellow)] px-3 font-mono text-[0.6rem] font-medium uppercase tracking-[0.08em] text-[#17161a] transition-colors hover:bg-[var(--color-text)] md:bg-transparent md:px-0 md:text-[0.72rem] md:font-normal md:tracking-[0.24em] md:hover:bg-transparent ${
                accountActive
                  ? "md:text-[var(--color-text)]"
                  : "md:text-[var(--color-text-muted)] md:hover:text-[var(--color-text-soft)]"
              }`}
            >
              {isAuthenticated ? "Профиль" : "Вход"}
            </Link>
          </div>
        </div>
        <HeaderNavigation key={pathname} />
        <div className="hidden lg:flex lg:justify-end">
          <div className="flex items-center gap-3">
            <SiteSearch />
            <Link
              href={accountItem.href}
              className={`inline-flex min-h-10 items-center font-mono text-[0.72rem] uppercase tracking-[0.24em] transition-colors ${
                accountActive
                  ? "text-[var(--color-text)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text-soft)]"
              }`}
            >
              {accountItem.label}
            </Link>
          </div>
        </div>
      </div>

      {isMenuOpen ? (
        <div
          ref={mobileMenuRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Мобильная навигация"
          className="fixed inset-0 z-50 overflow-y-auto flex min-h-[100dvh] flex-col bg-[var(--color-bg)] md:hidden"
        >
          <div className="site-frame flex min-h-14 items-center justify-between py-2">
            <Link href="/" aria-label="KODO" className="group inline-flex items-center" onClick={() => setIsMenuOpen(false)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/logologo.png"
                alt=""
                width={1116}
                height={271}
                className="h-auto w-14"
                draggable="false"
              />
            </Link>
            <div className="flex items-center gap-1">
              <SiteSearch panelClassName="max-md:fixed max-md:left-4 max-md:right-4 max-md:top-16 max-md:w-auto" />
              <button
                type="button"
                aria-label="Закрыть меню"
                onClick={closeMobileMenu}
                className="inline-flex min-h-11 min-w-11 items-center justify-center border border-[var(--color-border)] px-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[var(--color-text)] transition-colors hover:border-[var(--color-border-strong)] hover:bg-[var(--color-panel-strong)]"
              >
                <span className="relative block h-4 w-4" aria-hidden="true">
                  <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 rotate-45 bg-current" />
                  <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 -rotate-45 bg-current" />
                </span>
                <span className="sr-only">Закрыть</span>
              </button>
            </div>
          </div>

          <div className="site-frame flex flex-1 flex-col justify-between pb-6 pt-8">
            <HeaderNavigation mobile onNavigate={() => setIsMenuOpen(false)} />

            <Link
              href={accountItem.href}
              onClick={() => setIsMenuOpen(false)}
              className={`mt-8 flex min-h-14 items-center justify-between px-4 font-mono text-[0.7rem] uppercase tracking-[0.16em] transition-colors ${
                accountActive
                  ? "bg-[var(--color-text)] text-[var(--color-accent-contrast)]"
                  : "bg-[var(--color-brand-yellow)] text-[#17161a] hover:bg-[var(--color-text)]"
              }`}
            >
              {accountItem.label}
              <span className="text-base" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
