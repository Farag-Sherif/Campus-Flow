import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/* Reusable title hook used by pages */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} — Campus Flow`;
  }, [title]);
}

export function useScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
}
