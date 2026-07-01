"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LinkPrefetcher({ href }: { href: string }) {
  const { prefetch } = useRouter();

  useEffect(() => {
    prefetch(href);
  }, [href]);

  return null;
}
