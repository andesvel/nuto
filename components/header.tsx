import * as React from "react";
import { Link, useNavigation } from "react-router";
import { ThemeSwitcher } from "@/components/theme-switcher";
import {
  SignedIn,
  SignedOut,
  UserButton,
  SignInButton,
} from "@clerk/react-router";
import { LayoutDashboard, LogIn } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { Button } from "./ui/button";
import { Input } from "@ui/input";
import { Search, Loader, ArrowRight } from "lucide-react";
import { NutoLogo } from "@components/icons/logo";

import CreateLink from "@components/links/create-link";
import SortLinks, { type SortValue } from "@/components/links/sort-links";
import { cn } from "@/lib/utils";
import { useT } from "@/app/i18n";
import { LanguageSwitcher } from "@/components/language-switcher";
import { DashboardTabs } from "@/components/dashboard-tabs";

// True once the page has scrolled away from the top. Only listens when
// enabled, so pages that don't use it pay nothing.
function useScrolled(enabled: boolean): boolean {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    if (!enabled) return;
    const update = () => setScrolled(window.scrollY > 0);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [enabled]);

  return scrolled;
}

export default function Header({
  onDashboard,
  analyticsToolbar,
  onLanding,
  onDocs,
  hideSession,
  linkCount,
  linkLimit,
  searchQuery,
  onSearchChange,
  sort,
  onSortChange,
  className,
  ref,
}: {
  onDashboard?: boolean;
  /** Renders the dashboard's Analytics tab toolbar instead of the links one */
  analyticsToolbar?: React.ReactNode;
  onLanding?: boolean;
  onDocs?: boolean;
  hideSession?: boolean;
  linkCount?: number;
  linkLimit?: number | null;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  sort?: SortValue;
  onSortChange?: (v: SortValue) => void;
  className?: string;
  ref?: React.Ref<HTMLElement>;
}) {
  const t = useT();
  const navigation = useNavigation();
  // Dashboard: a separator-colored edge once content scrolls under
  const showScrollEdge = !!onDashboard || !!analyticsToolbar;
  const scrolled = useScrolled(showScrollEdge);
  const isNavigatingToDashboard =
    navigation.state === "loading" &&
    navigation.location.pathname === "/dashboard";
  return (
    <>
      <header
        ref={ref}
        className={cn(
          "[view-transition-name:site-header] mb-4 sticky top-0 z-50 w-full backdrop-blur-sm backdrop-saturate-150 supports-[backdrop-filter]:bg-card/30 pt-[env(safe-area-inset-top)]",
          showScrollEdge &&
            "border-b transition-colors duration-200 motion-reduce:transition-none",
          showScrollEdge && (scrolled ? "border-border" : "border-transparent"),
          className,
        )}
      >
        <div className="c-root flex flex-col">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <NutoLogo withText />
              {onDocs && (
                <SignedIn>
                  {isNavigatingToDashboard ? (
                    <Button variant="outline" disabled>
                      <Loader strokeWidth={2} className="animate-spin" />
                      <span>{t.common.loading}</span>
                    </Button>
                  ) : (
                    <Button asChild variant="outline" className="group">
                      <Link to="/dashboard" viewTransition>
                        <span>{t.header.goToDashboard}</span>
                        <ArrowRight
                          strokeWidth={2}
                          className="duration-300 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </Button>
                  )}
                </SignedIn>
              )}
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <LanguageSwitcher />
              {!onDocs && <ThemeSwitcher />}
              <div className="flex items-center">
                <Link
                  to="https://github.com/andesvel/nuto"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="sr-only">{t.header.github}</span>
                  <SiGithub
                    size={20}
                    className="hover:text-foreground transition-colors duration-200 ease-in-out"
                  />
                </Link>
              </div>
              {!hideSession && (
                <>
                  <SignedIn>
                    {onLanding && (
                      <Button asChild variant="ghost" className="max-sm:px-2.5">
                        <Link to="/dashboard" viewTransition>
                          {isNavigatingToDashboard ? (
                            <Loader className="animate-spin" />
                          ) : (
                            <LayoutDashboard />
                          )}
                          <span className="max-sm:sr-only">
                            {t.header.goToDashboard}
                          </span>
                        </Link>
                      </Button>
                    )}
                    <UserButton />
                  </SignedIn>
                  <SignedOut>
                    <SignInButton mode="modal">
                      <Button variant="ghost" className="group max-sm:px-2.5">
                        <LogIn
                          size={18}
                          className="duration-300 group-hover:translate-x-0.5"
                        />
                        <span className="max-sm:sr-only">{t.header.signIn}</span>
                      </Button>
                    </SignInButton>
                  </SignedOut>
                </>
              )}
            </div>
          </div>
          {(onDashboard || analyticsToolbar) && (
            <div className="pt-1">
              <DashboardTabs />
            </div>
          )}
          {analyticsToolbar && (
            <div className="flex flex-wrap items-center justify-between gap-2 py-4">
              {analyticsToolbar}
            </div>
          )}
          {onDashboard && (
            <header className="h-full flex justify-between py-4 items-center gap-2">
              <div className="flex-1 relative md:max-w-1/2 lg:max-w-1/4">
                <Search
                  className="absolute z-10 left-2 top-1/2 -translate-y-1/2 transform text-muted-foreground"
                  size="16"
                  strokeWidth={2}
                />
                <Input
                  type="search"
                  autoComplete="off"
                  placeholder={t.header.searchPlaceholder}
                  className="pl-8"
                  value={searchQuery ?? ""}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2">
                {linkCount !== undefined && (
                  <div className="h-9 flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm backdrop-blur-xl backdrop-saturate-150 bg-background/30 shadow-xs">
                    <span
                      key={linkCount}
                      className="font-medium text-foreground"
                    >
                      {linkCount}
                    </span>
                    <span className="text-muted-foreground">
                      {linkLimit != null && (
                        <span key={linkLimit}>/ {linkLimit} </span>
                      )}
                      <span className="hidden sm:inline">{t.header.links}</span>
                    </span>
                  </div>
                )}
                {sort && onSortChange && (
                  <SortLinks value={sort} onChange={onSortChange} />
                )}
                <CreateLink
                  linkCount={linkCount}
                  linkLimit={linkLimit}
                  openFromDraft
                />
              </div>
            </header>
          )}
        </div>
      </header>
    </>
  );
}
