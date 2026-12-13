"use client";
import { lazy, memo, Suspense, useEffect, useState } from "react";
import { isReactSnapPrerender, isAuditBot } from "@/lib/prerender";
import { prefetchPopup } from "@/lib/popup-cache";

const PopUp = lazy(() => import("@/components/common/pop-up"));

const DEFAULT_DELAY_AFTER_INTERACTION_MS = 200;

const DeferredPopUp = memo(function DeferredPopUp({
  delay = DEFAULT_DELAY_AFTER_INTERACTION_MS,
  slug,
  ...props
}: any) {
  const [shouldRender, setShouldRender] = useState(false);
  const isPrerendering = isReactSnapPrerender();

  useEffect(() => {
    if (isPrerendering || isAuditBot() || !slug) return;
    if (sessionStorage.getItem(`popup_hidden_${slug}`) === "true") return;

    let timer: any;
    let fallbackTimer: any;

    const trigger = () => {
      // Remove all event listeners and cancel fallback timer immediately
      window.removeEventListener("scroll", trigger);
      window.removeEventListener("pointerdown", trigger);
      window.removeEventListener("touchstart", trigger);
      window.removeEventListener("mousemove", trigger);
      window.removeEventListener("keydown", trigger);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);

      // Prefetch popup data in the background so it is ready when the dialog opens
      prefetchPopup(slug).catch(() => {});

      timer = window.setTimeout(() => {
        setShouldRender(true);
      }, delay);
    };

    window.addEventListener("scroll", trigger, { once: true, passive: true });
    window.addEventListener("pointerdown", trigger, { once: true, passive: true });
    window.addEventListener("touchstart", trigger, { once: true, passive: true });
    window.addEventListener("mousemove", trigger, { once: true, passive: true });
    window.addEventListener("keydown", trigger, { once: true, passive: true });

    // Fallback: Display after genuine engaged session (30s) if user hasn't interacted
    fallbackTimer = window.setTimeout(trigger, 30000);

    return () => {
      window.removeEventListener("scroll", trigger);
      window.removeEventListener("pointerdown", trigger);
      window.removeEventListener("touchstart", trigger);
      window.removeEventListener("mousemove", trigger);
      window.removeEventListener("keydown", trigger);
      if (timer) window.clearTimeout(timer);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
    };
  }, [delay, isPrerendering, slug]);

  if (!shouldRender) return null;

  return (
    <Suspense fallback={null}>
      <PopUp slug={slug} {...props} />
    </Suspense>
  );
});

export default DeferredPopUp;
