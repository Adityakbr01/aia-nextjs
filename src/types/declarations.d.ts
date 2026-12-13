/**
 * Ambient declarations for packages without bundled TypeScript types and
 * for the legacy `window` globals used by the analytics/banner snippets.
 */

declare module "react-lazy-load-image-component" {
  import type { ComponentType, ImgHTMLAttributes } from "react";

  export interface LazyLoadImageProps extends ImgHTMLAttributes<HTMLImageElement> {
    effect?: string;
    threshold?: number;
    visibleByDefault?: boolean;
    placeholderSrc?: string;
    scrollContainer?: string;
    wrapperProps?: Record<string, unknown>;
  }

  export const LazyLoadImage: ComponentType<LazyLoadImageProps>;
  export const LazyLoadComponent: ComponentType<{
    children?: React.ReactNode;
    [key: string]: unknown;
  }>;
  export const trackWindowScroll: (element?: HTMLElement) => void;
}

declare module "nprogress" {
  const NProgress: {
    configure: (options: Record<string, unknown>) => void;
    start: () => void;
    done: (force?: boolean) => void;
    set: (n: number) => void;
    inc: (amount?: number) => void;
    isStarted: () => boolean;
  };
  export default NProgress;
}

declare module "leaflet.markercluster/dist/leaflet.markercluster.js";

interface Window {
  __GA_LOADED__?: boolean;
  __AIA_LOAD_GTAG__?: () => Promise<void>;
  __AIA_ANALYTICS_INSTALLED__?: boolean;
  __GTAG_CONFIGURED__?: boolean;
  gtag?: (...args: any[]) => void;
  dataLayer?: any[];
  __SSG_BLOGS__?: { blogs?: any[]; imageBase?: string };
  __SSG_BANNERS__?: Record<string, unknown>;
  __REACT_QUERY_STATE__?: unknown;
}
