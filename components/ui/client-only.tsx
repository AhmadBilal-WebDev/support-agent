"use client";

import { useEffect, useState } from "react";

/**
 * A wrapper component to only render content on the client side
 * Useful for components that use browser-only APIs or hooks that aren't compatible with SSR
 */
export function ClientOnly({ children }: { children: React.ReactNode }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Don't render anything on the server
  if (!isClient) {
    return null;
  }

  return <>{children}</>;
}
