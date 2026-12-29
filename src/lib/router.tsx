import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Language } from "../types";

export interface SplitLocaleResult {
  locale: Language | null;
  basePath: string;
}

export function splitLocalePath(pathname: string): SplitLocaleResult {
  const clean = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname || "/";
  if (clean === "/ar") return { locale: "ar", basePath: "/" };
  if (clean.startsWith("/ar/")) return { locale: "ar", basePath: clean.slice(3) || "/" };
  if (clean === "/fa") return { locale: "fa", basePath: "/" };
  if (clean.startsWith("/fa/")) return { locale: "fa", basePath: clean.slice(3) || "/" };
  return { locale: null, basePath: clean };
}

export function localizePath(to: string, lang: Language): string {
  const [pathPart, searchPart] = to.split("?");
  const normalized = pathPart && pathPart.startsWith("/") ? pathPart : `/${pathPart ?? ""}`;
  const { basePath } = splitLocalePath(normalized);
  const localized =
    lang === "en" ? basePath : basePath === "/" ? `/${lang}` : `/${lang}${basePath}`;
  return searchPart ? `${localized}?${searchPart}` : localized;
}

interface NavigateOptions {
  replace?: boolean;
  /** Pass true when providing an already-localized path (e.g. during language switching). */
  raw?: boolean;
  /** Pass true to keep current scroll position (e.g. when updating filter search params). */
  preserveScroll?: boolean;
}

interface RouterContextValue {
  rawPathname: string;
  pathname: string;
  urlLocale: Language | null;
  search: string;
  navigate: (to: string, options?: NavigateOptions) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function parseTarget(to: string): { pathname: string; search: string } {
  const [pathPart, searchPart] = to.split("?");
  const normalizedPath = pathPart && pathPart.startsWith("/") ? pathPart : `/${pathPart ?? ""}`;
  return {
    pathname:
      normalizedPath.length > 1 && normalizedPath.endsWith("/")
        ? normalizedPath.slice(0, -1)
        : normalizedPath,
    search: searchPart ? `?${searchPart}` : "",
  };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname:
      typeof window !== "undefined" ? parseTarget(window.location.pathname).pathname : "/",
    search: typeof window !== "undefined" ? window.location.search : "",
  }));

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        pathname: parseTarget(window.location.pathname).pathname,
        search: window.location.search,
      });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const { locale: urlLocale, basePath } = useMemo(
    () => splitLocalePath(locationState.pathname),
    [locationState.pathname]
  );

  const navigate = useCallback(
    (to: string, options?: NavigateOptions) => {
      const target = options?.raw ? to : localizePath(to, urlLocale ?? "en");
      const { pathname, search } = parseTarget(target);
      const full = `${pathname}${search}`;
      if (options?.replace) {
        window.history.replaceState({}, "", full);
      } else {
        window.history.pushState({}, "", full);
      }
      setLocationState({ pathname, search });
      if (!options?.preserveScroll) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [urlLocale]
  );

  const value = useMemo(
    () => ({
      rawPathname: locationState.pathname,
      pathname: basePath,
      urlLocale,
      search: locationState.search,
      navigate,
    }),
    [locationState.pathname, basePath, urlLocale, locationState.search, navigate]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used inside RouterProvider");
  return ctx;
}

interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  to: string;
}

export function Link({ to, onClick, ...props }: LinkProps) {
  const { navigate, urlLocale } = useRouter();
  const href = localizePath(to, urlLocale ?? "en");
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigate(href, { raw: true });
  };
  return <a href={href} onClick={handleClick} {...props} />;
}
