import { useEffect, useRef, useState } from "react";
export function useDeferredAnimation(shouldAnimate: boolean = true) {
  const ref = useRef<boolean>(false);

  useEffect(() => {
    // Check if the page is idle before starting animations
    if ("requestIdleCallback" in window) {
      requestIdleCallback(() => {
        ref.current = true;
      });
    } else {
      // Fallback for browsers without requestIdleCallback
      setTimeout(() => {
        ref.current = true;
      }, 2000);
    }
  }, []);

  return ref.current && shouldAnimate;
}

export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return prefersReducedMotion;
}

export function useConnectionType() {
  const [isSlowConnection, setIsSlowConnection] = useState(false);

  useEffect(() => {
    if ("connection" in navigator) {
      const connection = (navigator as any).connection;
      const effectiveType = connection.effectiveType;

      // 2g and 3g are considered slow
      setIsSlowConnection(effectiveType === "2g" || effectiveType === "3g");

      const handleChange = () => {
        const newEffectiveType = connection.effectiveType;
        setIsSlowConnection(
          newEffectiveType === "2g" || newEffectiveType === "3g"
        );
      };

      connection.addEventListener("change", handleChange);
      return () => connection.removeEventListener("change", handleChange);
    }
  }, []);

  return isSlowConnection;
}
