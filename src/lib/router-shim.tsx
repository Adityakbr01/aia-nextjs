"use client";

/**
 * react-router-dom compatibility shim for the Next.js migration.
 *
 * The legacy Vite/React-Router components import `Link`, `useNavigate`,
 * `useLocation`, `useParams` and `useSearchParams` from "react-router-dom".
 * This module re-implements that small surface on top of Next.js navigation
 * (`next/link` + `next/navigation`) so ~60 legacy files keep working without
 * per-file rewrites. New code in `app/` should use Next.js APIs directly.
 *
 * Route param names in `app/` deliberately match the legacy React Router
 * names (`[id]`, `[slug]`, `[courseName]`, `[questions_module]`) so
 * `useParams()` destructuring in legacy components returns the same keys.
 */

import React, { useEffect, useState } from "react";
import NextLink from "next/link";
import {
  useRouter,
  usePathname,
  useParams as useNextParams,
  useSearchParams as useNextSearchParams,
} from "next/navigation";

type ToTarget = string | { pathname?: string; search?: string; hash?: string };

function toHref(to: ToTarget): string {
  if (typeof to === "string") return to;
  return `${to.pathname || "/"}${to.search || ""}${to.hash || ""}`;
}

const EXTERNAL_RE = /^((https?:)?\/\/|mailto:|tel:)/i;

type LinkProps = Omit<React.ComponentPropsWithoutRef<typeof NextLink>, "href"> & {
  to: ToTarget;
  replace?: boolean;
  state?: unknown;
};

export function Link({ to, replace: _replace, state: _state, children, ...rest }: LinkProps) {
  const href = toHref(to);
  if (EXTERNAL_RE.test(href)) {
    return (
      <a href={href} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <NextLink href={href} {...rest}>
      {children}
    </NextLink>
  );
}

type NavLinkProps = LinkProps & {
  className?: string | ((props: { isActive: boolean }) => string);
  children?: React.ReactNode | ((props: { isActive: boolean }) => React.ReactNode);
};

export function NavLink({ to, className, children, ...rest }: NavLinkProps) {
  const pathname = usePathname() || "/";
  const href = toHref(to);
  const isActive = pathname === href || pathname.startsWith(`${href}/`);
  const resolvedClassName =
    typeof className === "function"
      ? (className as unknown as (p: { isActive: boolean }) => string)({ isActive })
      : className;
  const resolvedChildren =
    typeof children === "function"
      ? (children as unknown as (p: { isActive: boolean }) => React.ReactNode)({ isActive })
      : children;
  return (
    <Link to={href} className={resolvedClassName} {...rest}>
      {resolvedChildren}
    </Link>
  );
}

export function Navigate({ to, replace = true }: { to: ToTarget; replace?: boolean }) {
  const router = useRouter();
  const href = toHref(to);
  useEffect(() => {
    if (replace) router.replace(href);
    else router.push(href);
  }, [href, replace, router]);
  return null;
}

export type NavigateFunction = (
  to: string | number,
  options?: { replace?: boolean; state?: unknown },
) => void;

export function useNavigate(): NavigateFunction {
  const router = useRouter();
  return (to: string | number, options?: { replace?: boolean; state?: unknown }) => {
    if (typeof to === "number") {
      if (to < 0) router.back();
      else router.forward();
      return;
    }
    if (options?.replace) router.replace(to);
    else router.push(to);
  };
}

export function useLocation() {
  const pathname = usePathname() || "/";
  // Deliberately NOT built on `useSearchParams()`: that hook forces a CSR
  // bailout during static prerendering, which silently dropped whole
  // sections (e.g. course "About" blocks with their <h1>) from the initial
  // HTML. Pathname is SSR-safe via usePathname; search/hash sync on mount.
  const [search, setSearch] = useState("");
  const [hash, setHash] = useState("");
  useEffect(() => {
    setSearch(window.location.search);
    setHash(window.location.hash);
  }, [pathname]);
  return {
    pathname,
    search,
    hash,
    state: null as { from?: string } | null,
    key: pathname,
  };
}

export function useParams() {
  return useNextParams() as Record<string, string | string[] | undefined>;
}

export function useSearchParams() {
  return useNextSearchParams();
}

export function Outlet() {
  return null;
}
