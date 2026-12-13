"use client";
import { lazy, Suspense, useEffect, useState } from "react";
import { useLocation } from "@/lib/router-shim";
import Navbar from "@/layout/navbar";
import { isReactSnapPrerender, scheduleIdle } from "@/lib/prerender";

const Footer = lazy(() => import("@/layout/footer"));

const DeferredFooter = () => {
  const { pathname } = useLocation();
  const isPrerendering = isReactSnapPrerender();
  const isHome = pathname === "/";
  const [showFooter, setShowFooter] = useState(!isHome);

  useEffect(() => {
    if (pathname !== "/") {
      setShowFooter(true);
      return;
    }

    if (isPrerendering) {
      setShowFooter(false);
      return;
    }

    setShowFooter(false);
    const renderFooter = () => setShowFooter(true);
    return scheduleIdle(renderFooter, { delay: 12000, timeout: 3000 });
  }, [isPrerendering, pathname]);

  if (!showFooter) return null;

  return (
    <Suspense fallback={null}>
      <Footer />
    </Suspense>
  );
};

const Layout = ({ children }: any) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="grow min-h-screen">{children}</main>

      <DeferredFooter />
    </div>
  );
};

export default Layout;
