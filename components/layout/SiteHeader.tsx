"use client";
import { homeChoices, type EditionNavigation } from "@/lib/i18n/editions";
import { displayNavigationPath } from "@/lib/i18n/traditionalRoutes";

import { ChevronDown, Menu, X } from "lucide-react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useLocale } from "@/components/i18n/LocaleContext";
import { LanguageButton, publicSinsPage } from "@/components/sevenSinsLocal/Languages";
import { LocaleSwitcher } from "@/components/i18n/LocaleSwitcher";
import { useLocaleSwitchHref, useTraditionalSwitchHref } from "@/components/i18n/useLocaleSwitchHref";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import {
  PublicNavigationLink,
  PublicNavigationPendingIndicator,
} from "@/components/navigation/PublicNavigationPendingIndicator";
import { getDictSync } from "@/lib/i18n/getDict";
import { persistLocalePreferenceCookie } from "@/lib/i18n/clientLocalePreference";
import { LANGUAGE_MENU_LABELS, LANGUAGE_MENU_ORDER, type DisplayLocale } from "@/lib/i18n/locales";
import {
  getHeaderDropdownMenus,
  type HeaderNavKey,
} from "@/lib/navigation/headerDropdownMenus";
import type { ProductPriorityEnvSnapshot } from "@/lib/rollout/scaleRollout";
import { shouldDisableLocaleSwitchLinks } from "@/lib/seo/seoHoldlistRoutes";
import { cn } from "@/lib/utils";

const SiteHeaderDropdownPanel = dynamic(
  () => import("@/components/layout/SiteHeaderDropdownPanel")
);
const subscribeReady = () => () => {};

function shouldHideNavItem(
  item: { key: HeaderNavKey; href: string; label: string },
  flags: ProductPriorityEnvSnapshot
): boolean {
  return item.key === "articles" && !flags.articlesEnabled;
}

function shouldHideMenuHref(href: string, flags: ProductPriorityEnvSnapshot): boolean {
  if (!flags.articlesEnabled && href.startsWith("/articles")) return true;
  if (!flags.topicsEnabled && href.startsWith("/topics")) return true;
  if (!flags.careerRecommendEnabled && href.startsWith("/career/recommendations")) return true;
  return false;
}

function HomeLanguages({ label, current }: { label: string; current: string }) {
  return <details className="relative">
    <summary className="fm-site-header-link">{label}</summary>
    <div className="absolute end-0 z-50 max-h-[70vh] overflow-y-auto rounded-lg bg-white p-2 shadow-lg">
      {homeChoices().map(({ locale, href, name, tag }) =>
        <a key={locale} lang={tag} dir="auto" href={href} aria-current={locale === current ? "page" : undefined}
          className="flex min-h-11 items-center whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold">{name}</a>)}
    </div>
  </details>;
}

const headerContainerClass = "max-w-[1320px] px-6 py-2.5 md:px-10 xl:px-12";

export function SiteHeader(props: { locale?: DisplayLocale; productPriority?: ProductPriorityEnvSnapshot; edition?: EditionNavigation }) {
  const pathname = usePathname();
  const nav = props.edition;
  if (!nav) return <StandardHeader {...props} />;
  return <header data-site-header="true" data-private-result-print-hidden="true"
    className="sticky top-0 z-50 border-b border-[var(--fm-border-soft)] bg-white text-[var(--fm-text-main)]">
    <Container data-testid="site-header-container" className={headerContainerClass}>
      <div className="flex items-center justify-between gap-3">
        {nav.home ? <a href={nav.home} className="font-serif font-semibold tracking-tight">{nav.brand}</a> : nav.brand}
        {nav.tests.length>0 && <details className="relative">
          <summary className="fm-site-header-link">{nav.navigationLabel}</summary>
          <nav aria-label={nav.navigationLabel} className="absolute end-0 z-50 max-h-[70vh] overflow-y-auto rounded-lg bg-white p-2 shadow-lg">
            {nav.tests.map(item=><a key={item.href} href={item.href}
              className="flex min-h-11 items-center max-w-[75vw] whitespace-normal rounded-lg px-3 py-2 text-sm font-semibold">{item.label}</a>)}
          </nav>
        </details>}
        {nav.home && pathname === nav.home && <HomeLanguages label={nav.language} current={nav.locale} />}
      </div>
    </Container>
  </header>;
}

function StandardHeader({
  locale: displayLocale,
  productPriority,
}: {
  locale?: DisplayLocale;
  productPriority?: ProductPriorityEnvSnapshot;
}) {
  const ready = useSyncExternalStore(subscribeReady, () => true, () => false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileExpandedKey, setMobileExpandedKey] = useState<HeaderNavKey | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<HeaderNavKey | null>(null);
  const desktopNavRef = useRef<HTMLDivElement | null>(null);
  const mobileDialogRef = useRef<HTMLElement | null>(null);
  const openDropdownTimeoutRef = useRef<number | null>(null);
  const closeDropdownTimeoutRef = useRef<number | null>(null);
  const pathname = usePathname() ?? "/";
  const contextLocale = useLocale();
  const locale = displayLocale ?? contextLocale;
  const dict = getDictSync(locale);
  const withLocale = (path: string) => displayNavigationPath(path, locale);
  const sinsPage = publicSinsPage(pathname);
  // If no localized CMS editions qualify, keep the standard language switcher.
  const hasSinsMenu = useSyncExternalStore(
    (notify) => {
      if (!sinsPage) return () => {};
      const observer = new MutationObserver(notify);
      observer.observe(document.body, { childList: true, subtree: true });
      return () => observer.disconnect();
    },
    () => sinsPage && !!document.getElementById("sins-language-menu"),
    () => sinsPage,
  );
  const isHomeRoute = pathname === "/zh-TW" || pathname === "/zh" || pathname === "/en" || pathname === "/";
  const expandedHome = isHomeRoute && pathname !== "/zh" && homeChoices().length > LANGUAGE_MENU_ORDER.length;
  const localeHrefs = {
    zh: useLocaleSwitchHref(pathname, "zh"),
    en: useLocaleSwitchHref(pathname, "en"),
    "zh-TW": useTraditionalSwitchHref(pathname),
  };
  const disableLocaleSwitchLinks = shouldDisableLocaleSwitchLinks(pathname);
  const priorityFlags: ProductPriorityEnvSnapshot = useMemo(
    () =>
      productPriority ?? {
        mbtiPriorityMode: false,
        articlesEnabled: true,
        topicsEnabled: true,
        careerRecommendEnabled: true,
      },
    [productPriority]
  );

  const navItems = [
    { key: "tests", href: "/tests", label: dict.header.tests },
    { key: "articles", href: "/articles", label: dict.header.articles },
    { key: "personality", href: priorityFlags.topicsEnabled ? "/topics" : "/personality", label: dict.header.personality },
    { key: "career", href: "/career", label: dict.header.career },
    { key: "help", href: "/support", label: dict.header.help },
  ] satisfies Array<{ key: HeaderNavKey; href: string; label: string }>;
  const visibleNavItems = navItems.filter((item) => !shouldHideNavItem(item, priorityFlags));

  const dropdownMenuMap = useMemo(() => {
    return Object.fromEntries(
      getHeaderDropdownMenus(locale).map((menu) => [
        menu.key,
        menu.items.filter((item) => !shouldHideMenuHref(item.href, priorityFlags)),
      ])
    ) as Record<HeaderNavKey, Array<{ href: string; label: string }>>;
  }, [locale, priorityFlags]);
  const startButtonClass =
    "inline-flex h-9 min-h-[36px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[var(--fm-border-subtle)] bg-white px-4 text-[13px] font-semibold text-[var(--fm-text-main)] shadow-none transition hover:bg-[var(--fm-lime-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fm-text-main)]/20";

  function closeMobileMenu() {
    setMenuOpen(false);
    setMobileExpandedKey(null);
  }

  function handleMobileLinkClick() {
    closeMobileMenu();
  }

  function toggleMobileMenu() {
    setActiveDropdown(null);
    setMenuOpen((prev) => {
      const next = !prev;
      if (!next) {
        setMobileExpandedKey(null);
      }
      return next;
    });
  }

  function clearDropdownTimers() {
    if (openDropdownTimeoutRef.current) {
      window.clearTimeout(openDropdownTimeoutRef.current);
      openDropdownTimeoutRef.current = null;
    }

    if (closeDropdownTimeoutRef.current) {
      window.clearTimeout(closeDropdownTimeoutRef.current);
      closeDropdownTimeoutRef.current = null;
    }
  }

  function openDropdown(key: HeaderNavKey, delay = 0) {
    clearDropdownTimers();

    if (delay > 0) {
      openDropdownTimeoutRef.current = window.setTimeout(() => {
        setActiveDropdown(key);
        openDropdownTimeoutRef.current = null;
      }, delay);
      return;
    }

    setActiveDropdown(key);
  }

  function closeDropdown(delay = 0) {
    if (openDropdownTimeoutRef.current) {
      window.clearTimeout(openDropdownTimeoutRef.current);
      openDropdownTimeoutRef.current = null;
    }

    if (delay > 0) {
      if (closeDropdownTimeoutRef.current) {
        window.clearTimeout(closeDropdownTimeoutRef.current);
      }

      closeDropdownTimeoutRef.current = window.setTimeout(() => {
        setActiveDropdown(null);
        closeDropdownTimeoutRef.current = null;
      }, delay);
      return;
    }

    setActiveDropdown(null);
  }

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!desktopNavRef.current) return;
      const target = event.target;
      if (target instanceof Node && !desktopNavRef.current.contains(target)) {
        setActiveDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setMenuOpen(false);
        setMobileExpandedKey(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearDropdownTimers();
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (!menuOpen) return;

    const { style } = document.body;
    const previousOverflow = style.overflow;
    const returnFocus = document.activeElement;
    style.overflow = "hidden";
    mobileDialogRef.current?.querySelector<HTMLButtonElement>("button")?.focus();

    function trapFocus(event: KeyboardEvent) {
      if (event.key !== "Tab") return;
      const links = mobileDialogRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!links?.length) return;
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && (document.activeElement === first || !mobileDialogRef.current?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !mobileDialogRef.current?.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", trapFocus);

    return () => {
      style.overflow = previousOverflow;
      document.removeEventListener("keydown", trapFocus);
      if (returnFocus instanceof HTMLElement && returnFocus.isConnected) returnFocus.focus();
    };
  }, [menuOpen]);

  return (
    <header
      data-private-result-print-hidden="true"
      data-site-header="true"
      data-site-header-ready={ready ? "true" : "false"}
      className="sticky top-0 z-50 border-b border-[var(--fm-border-soft)] bg-white text-[var(--fm-text-main)]"
    >
      <Suspense fallback={null}>
        <PublicNavigationPendingIndicator locale={locale} />
      </Suspense>
      <Container
        data-testid="site-header-container"
        className={headerContainerClass}
      >
        <div className="flex items-center justify-between gap-3">
          <div className={cn("min-w-0 shrink-0", isHomeRoute && "lg:justify-self-start")}>
            <PublicNavigationLink
              href={withLocale("/")}
              className={cn(
                "font-serif font-semibold tracking-tight text-[var(--fm-text-main)]",
                isHomeRoute
                  ? "text-[1.22rem] leading-none xl:text-[1.28rem]"
                  : "text-[1.22rem] leading-none xl:text-[1.28rem]"
              )}
            >
              {dict.header.brand}
            </PublicNavigationLink>
          </div>

          {hasSinsMenu && <div className="ms-auto lg:hidden"><LanguageButton lang={locale} /></div>}
          <button
            type="button"
            disabled={!ready}
            aria-expanded={menuOpen}
            aria-label={dict.header.menu}
            onClick={toggleMobileMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--fm-border-subtle)] bg-white text-[var(--fm-text-main)] transition hover:bg-[var(--fm-lime-soft)] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <div
            ref={desktopNavRef}
            className="hidden min-w-0 flex-1 items-center justify-end gap-4 xl:gap-5 lg:flex"
          >
            <nav
              className="flex min-w-0 flex-1 flex-nowrap items-center justify-end gap-4 xl:gap-5"
            >
              {visibleNavItems.map((item) => {
                const menuId = `header-dropdown-${item.key}`;
                const triggerId = `header-trigger-${item.key}`;
                const isOpen = activeDropdown === item.key;
                const items = dropdownMenuMap[item.key] ?? [];
                const hasSubmenu = item.key !== "help" && items.some(({ href }) => href !== item.href);

                return (
                  <div
                    key={item.key}
                    className="relative shrink-0"
                    onMouseEnter={() => hasSubmenu ? openDropdown(item.key, 70) : closeDropdown()}
                    onMouseLeave={() => closeDropdown(110)}
                    onBlur={(event) => {
                      const nextTarget = event.relatedTarget;
                      if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                        closeDropdown();
                      }
                    }}
                  >
                    <div className="flex items-center gap-0.5">
                      <PublicNavigationLink
                        href={withLocale(item.href)}
                        prefetch={false}
                        className="fm-site-header-link"
                        data-testid={`desktop-primary-nav-link-${item.key}`}
                        onClick={() => setActiveDropdown(null)}
                      >
                        {item.label}
                      </PublicNavigationLink>
                      {hasSubmenu ? <button
                        id={triggerId}
                        type="button"
                        disabled={!ready}
                        aria-label={`${item.label} menu`}
                        aria-haspopup={items.length > 0 ? "menu" : undefined}
                        aria-expanded={isOpen}
                        aria-controls={items.length > 0 ? menuId : undefined}
                        onClick={() => setActiveDropdown((prev) => (prev === item.key ? null : item.key))}
                        onKeyDown={(event) => {
                          if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            openDropdown(item.key);
                          }

                          if (event.key === "Escape") {
                            event.preventDefault();
                            closeDropdown();
                          }
                        }}
                        className={cn(
                          "fm-site-header-link fm-site-header-trigger px-1.5"
                        )}
                      >
                        <ChevronDown className={isOpen ? "h-3.5 w-3.5 rotate-180 transition" : "h-3.5 w-3.5 transition"} />
                      </button> : null}
                    </div>

                    {hasSubmenu && isOpen && items.length > 0 ? (
                      <Suspense fallback={null}>
                        <SiteHeaderDropdownPanel
                          id={menuId}
                          triggerId={triggerId}
                          items={items.map((menuItem) => ({
                            ...menuItem,
                            href: withLocale(menuItem.href),
                          }))}
                          onSelect={() => setActiveDropdown(null)}
                        />
                      </Suspense>
                    ) : null}
                  </div>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              {hasSinsMenu ? <LanguageButton lang={locale} /> : expandedHome
                ? <HomeLanguages label={LANGUAGE_MENU_LABELS[locale]} current={locale} />
                : <LocaleSwitcher locale={locale} />}

              {/* A new document gives private account metadata its own lifecycle. */}
              <a
                href={withLocale("/account")}
                className={startButtonClass}
              >
                {dict.header.profile}
              </a>
            </div>
          </div>
        </div>
      </Container>

      {menuOpen ? (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button
            type="button"
            aria-label={dict.header.closeMenu}
            onClick={closeMobileMenu}
            className="absolute inset-0 border-0 bg-slate-950/45 p-0 backdrop-blur-[1px]"
          />

          <aside
            ref={mobileDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={dict.header.menu}
            className="absolute right-0 top-0 flex h-[100dvh] w-[clamp(280px,82vw,360px)] flex-col border-l border-[var(--fm-border-subtle)] bg-[var(--fm-bg-page)] shadow-[-24px_0_56px_rgba(21,20,15,0.18)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--fm-border-soft)] px-4 py-4">
              <PublicNavigationLink href={withLocale("/")} prefetch={false} onClick={handleMobileLinkClick} className="font-serif text-xl font-semibold text-[#15140f]">
                {dict.header.brand}
              </PublicNavigationLink>
              <button
                type="button"
                aria-label={dict.header.closeMenu}
                onClick={closeMobileMenu}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--fm-border-subtle)] bg-[var(--fm-bg-page)] text-[#15140f] transition hover:bg-[var(--fm-bg-soft)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
              <nav className="space-y-1">
                {!isHomeRoute ? (
                  <PublicNavigationLink
                    href={withLocale("/")}
                    prefetch={false}
                    onClick={handleMobileLinkClick}
                    className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold text-[#15140f] transition hover:bg-[var(--fm-bg-soft)]"
                  >
                    {dict.header.home}
                  </PublicNavigationLink>
                ) : null}

                {visibleNavItems.map((item) => {
                  const isExpanded = mobileExpandedKey === item.key;
                  const menuItems = dropdownMenuMap[item.key] ?? [];
                  const hasSubmenu = item.key !== "help" && menuItems.some(({ href }) => href !== item.href);

                  return (
                    <div key={`mobile-group-${item.key}`} className="rounded-lg border border-[var(--fm-border-soft)] bg-[var(--fm-bg-page)]">
                      <div className="flex min-h-[44px] items-stretch">
                        <PublicNavigationLink
                          href={withLocale(item.href)}
                          prefetch={false}
                          onClick={handleMobileLinkClick}
                          data-testid={`mobile-primary-nav-link-${item.key}`}
                          className="flex flex-1 items-center rounded-l-lg px-3 py-2 text-sm font-semibold text-[#15140f] transition hover:bg-[var(--fm-bg-soft)]"
                        >
                          {item.label}
                        </PublicNavigationLink>
                        {hasSubmenu ? <button
                          type="button"
                          aria-label={`${item.label} menu`}
                          aria-expanded={isExpanded}
                          aria-controls={`mobile-submenu-${item.key}`}
                          onClick={() => setMobileExpandedKey((prev) => (prev === item.key ? null : item.key))}
                          className="flex min-h-[44px] w-12 items-center justify-center rounded-r-lg text-[#15140f] transition hover:bg-[var(--fm-bg-soft)]"
                        >
                          <ChevronDown className={isExpanded ? "h-4 w-4 rotate-180 transition" : "h-4 w-4 transition"} />
                        </button> : null}
                      </div>

                      {hasSubmenu && isExpanded ? (
                        <div id={`mobile-submenu-${item.key}`} role="menu" className="space-y-1 border-t border-[var(--fm-border-soft)] px-2 pb-2 pt-2">
                          {menuItems.map((menuItem, menuItemIndex) => (
                            <PublicNavigationLink
                              key={`mobile-submenu-link-${item.key}-${menuItem.href}-${menuItemIndex}`}
                              href={withLocale(menuItem.href)}
                              prefetch={false}
                              role="menuitem"
                              onClick={handleMobileLinkClick}
                              className="block rounded-md px-3 py-2 text-sm text-[#2a2620] transition hover:bg-[var(--fm-bg-soft)] hover:text-[#15140f]"
                            >
                              {menuItem.label}
                            </PublicNavigationLink>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })}

                {!hasSinsMenu && !disableLocaleSwitchLinks && expandedHome && homeChoices().map(choice=>
                  <a key={choice.locale} href={choice.href} lang={choice.tag} dir="auto" aria-current={choice.locale===locale?"page":undefined}
                    className="flex min-h-11 items-center rounded-lg border border-[var(--fm-border-soft)] px-3 py-2 text-sm font-semibold">
                    {choice.name}
                  </a>)}
                {!hasSinsMenu && !disableLocaleSwitchLinks && !expandedHome && LANGUAGE_MENU_ORDER.map((language) => {
                  const lang = language === "zh" ? "zh-CN" : language;
                  const label = LANGUAGE_MENU_LABELS[language];
                  const className = "flex min-h-11 items-center rounded-lg border border-[var(--fm-border-soft)] px-3 py-2 text-sm font-semibold";
                  if (language === locale) {
                    return <span key={language} lang={lang} aria-current="true" className={`${className} bg-[var(--fm-bg-soft)]`}>{label}</span>;
                  }

                  return (
                    <PublicNavigationLink
                      key={language}
                      href={localeHrefs[language]}
                      lang={lang}
                      prefetch={false}
                      className={className}
                      onClick={() => {
                        if (language !== "zh-TW") persistLocalePreferenceCookie(language);
                        handleMobileLinkClick();
                      }}
                    >
                      {label}
                    </PublicNavigationLink>
                  );
                })}
              </nav>
            </div>

            <div className="shrink-0 border-t border-[var(--fm-border-soft)] bg-[var(--fm-bg-page)] p-4">
              <div className="flex items-center gap-2">
                <a
                  href={withLocale("/account")}
                  className={`${buttonVariants({ size: "sm" })} flex-1 justify-center`}
                  onClick={handleMobileLinkClick}
                >
                  {dict.header.profile}
                </a>
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </header>
  );
}
