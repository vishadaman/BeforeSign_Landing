"use client";

import * as React from "react";
import { EarlyAccessModal } from "@/components/early-access/modal";

interface EarlyAccessContextValue {
  openEarlyAccess: (source?: string) => void;
}

const EarlyAccessContext = React.createContext<EarlyAccessContextValue | null>(null);

export function EarlyAccessProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const [source, setSource] = React.useState("unknown");

  const openEarlyAccess = React.useCallback((src?: string) => {
    setSource(src ?? "unknown");
    setOpen(true);
  }, []);

  const value = React.useMemo(() => ({ openEarlyAccess }), [openEarlyAccess]);

  return (
    <EarlyAccessContext.Provider value={value}>
      {children}
      <EarlyAccessModal open={open} onOpenChange={setOpen} source={source} />
    </EarlyAccessContext.Provider>
  );
}

export function useEarlyAccess() {
  const ctx = React.useContext(EarlyAccessContext);
  if (!ctx) {
    throw new Error("useEarlyAccess must be used within an EarlyAccessProvider");
  }
  return ctx;
}
