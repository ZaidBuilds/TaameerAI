"use client";

import { useEffect } from "react";

export default function WhatsAppRedirect({ href }: { href: string }) {
  useEffect(() => {
    const t = setTimeout(() => {
      window.location.replace(href);
    }, 300);
    return () => clearTimeout(t);
  }, [href]);

  return null;
}
