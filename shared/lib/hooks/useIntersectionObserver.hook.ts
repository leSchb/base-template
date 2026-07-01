import { useCallback, useEffect, useMemo, useState } from "react";
import { mergeRefs } from "../utils";

interface Props<RefT extends HTMLElement> {
  ref?: React.Ref<RefT>;
  triggeredOnce: boolean;
  options: {
    threshold: number;
  };
  observerCallback?: () => void;
}

export const useIntersectionObserver = <RefT extends HTMLElement>({
  ref,
  triggeredOnce,
  options,
  observerCallback,
}: Props<RefT>) => {
  const [container, setContainer] = useState<RefT | null>(null);
  const [isInView, setIsInView] = useState<boolean>(false);

  const observerRef = useCallback((node: RefT | null) => {
    setContainer(node);
  }, []);
  const containerRef = useMemo(() => mergeRefs(observerRef, ref), [ref]);

  useEffect(() => {
    if (!container) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        setIsInView(true);
        observerCallback?.();

        if (triggeredOnce) {
          observer.disconnect();
        }
      },
      { threshold: options.threshold },
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, [container, options.threshold, observerCallback]);

  return {
    containerRef,
    inView: isInView,
  };
};
