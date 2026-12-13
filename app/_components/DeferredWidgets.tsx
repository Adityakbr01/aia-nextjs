"use client";

/**
 * Deferred third-party widgets, ported from the old Vite `App.tsx` + the
 * analytics loader in `index.html`: GoogleAnalytics (gtag), GTM + Clarity on
 * first interaction, notification popup, floating contact and the toaster all
 * load only after the main UI settles (interaction or 8s idle), keeping them
 * out of the initial HTML/JS critical path.
 */

import React, { lazy, Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ScrollToTop from "@/components/common/scroll-to-top";
import { scheduleIdle } from "@/lib/prerender";

const GoogleAnalytics = lazy(() => import("@/components/google-analytics/google-analytics"));
const NotificationPopup = lazy(() => import("@/components/notification/notification-popup"));
const FloatingContact = lazy(() => import("@/components/common/floating-contact"));
const LazyToaster = lazy(() =>
  import("sonner").then((module) => ({ default: module.Toaster })),
);

function installAnalyticsLoader() {
  const w = window as any;
  if (w.__AIA_ANALYTICS_INSTALLED__) return;
  w.__AIA_ANALYTICS_INSTALLED__ = true;

  w.dataLayer = w.dataLayer || [];
  function gtag(...args: any[]) {
    w.dataLayer.push(args);
  }
  w.gtag = w.gtag || gtag;
  if (!w.__GTAG_CONFIGURED__) {
    w.gtag("js", new Date());
    w.gtag("config", "AW-16531559648");
    w.__GTAG_CONFIGURED__ = true;
  }

  let loaded = false;
  const startAnalytics = () => {
    if (loaded) return;
    loaded = true;
    const gtm = document.createElement("script");
    gtm.async = true;
    gtm.src = "https://www.googletagmanager.com/gtm.js?id=GTM-KJ7WJLKJ";
    document.head.appendChild(gtm);

    const gads = document.createElement("script");
    gads.async = true;
    gads.src = "https://www.googletagmanager.com/gtag/js?id=AW-16531559648";
    document.head.appendChild(gads);

    (function (c: any, l: any, a: any, r: any, i: any, t?: any, y?: any) {
      c[a] =
        c[a] ||
        function () {
          (c[a].q = c[a].q || []).push(arguments);
        };
      t = l.createElement(r);
      t.async = 1;
      t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);
    })(w, document, "clarity", "script", "z4o0i0ydf7");
  };

  w.__AIA_LOAD_GTAG__ = () => {
    startAnalytics();
    return Promise.resolve();
  };

  if (window.location.pathname.indexOf("thank-you") !== -1) {
    startAnalytics();
    return;
  }

  const events = ["pointerdown", "touchstart", "keydown", "wheel", "mousemove"];
  for (const event of events) {
    window.addEventListener(event, startAnalytics, { once: true, passive: true });
  }
}

export default function DeferredWidgets() {
  const pathname = usePathname() || "/";
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const isThankYouPage = cleanPath === "/thank-you";
  const [loadDeferredWidgets, setLoadDeferredWidgets] = useState(false);

  useEffect(() => {
    installAnalyticsLoader();

    let triggered = false;
    const trigger = () => {
      if (triggered) return;
      triggered = true;
      setLoadDeferredWidgets(true);
    };

    const events = ["scroll", "pointerdown", "touchstart", "keydown"];
    const onInteract = () => {
      events.forEach((e: any) => window.removeEventListener(e, onInteract));
      trigger();
    };
    events.forEach((e: any) => window.addEventListener(e, onInteract, { passive: true, once: true }));

    const cancelIdle = scheduleIdle(trigger, { delay: 8000, timeout: 2000 });
    return () => {
      events.forEach((e: any) => window.removeEventListener(e, onInteract));
      cancelIdle();
    };
  }, []);

  return (
    <>
      <Suspense fallback={null}>
        <ScrollToTop />
      </Suspense>
      {loadDeferredWidgets && (
        <Suspense fallback={null}>
          <GoogleAnalytics />
          {!isThankYouPage && !cleanPath.startsWith("/blogs/") && <NotificationPopup />}
          {!isThankYouPage && <FloatingContact />}
          <LazyToaster position="top-right" richColors />
        </Suspense>
      )}
    </>
  );
}
