'use client';
import NextLink from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { createElement, useCallback, useEffect, useMemo } from 'react';
const key = (path: string) => 'state:' + path.split('?')[0];
export function useNavigate() {
  const router = useRouter();
  return useCallback((to: any, opts: any = {}) => {
    if (typeof to === 'number') return router.back();
    if (opts.state) sessionStorage.setItem(key(to), JSON.stringify(opts.state));
    else sessionStorage.removeItem(key(to));
    router[opts.replace ? 'replace' : 'push'](to);
  }, [router]);
}
export function useLocation() {
  const pathname = usePathname();
  return useMemo(() => ({ pathname, state: JSON.parse(sessionStorage.getItem(key(pathname)) || 'null') }), [pathname]);
}
export function Link({ to, state, ...props }: any) {
  const onClick = (e: any) => {
    if (state) sessionStorage.setItem(key(to), JSON.stringify(state));
    props.onClick?.(e);
  };
  return createElement(NextLink, { ...props, href: to, onClick });
}
export function NavLink({ className, ...props }: any) {
  const isActive = usePathname() === props.to;
  return createElement(Link, { ...props, className: typeof className === 'function' ? className({ isActive }) : className });
}
export function Navigate({ to, replace }: any) {
  const navigate = useNavigate();
  useEffect(() => navigate(to, { replace }), [navigate, to, replace]);
  return null;
}
