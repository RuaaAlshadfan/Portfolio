"use client";

import { createContext, useContext, useState } from "react";
import { ReactLenis } from "lenis/react";

type LoaderCtx = { ready: boolean; setReady: (v: boolean) => void };

const LoaderContext = createContext<LoaderCtx>({ ready: false, setReady: () => {} });

export const useReady = () => useContext(LoaderContext).ready;
export const useSetReady = () => useContext(LoaderContext).setReady;

export default function Providers({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  return (
    <LoaderContext.Provider value={{ ready, setReady }}>
      <ReactLenis root options={{ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1 }}>
        {children}
      </ReactLenis>
    </LoaderContext.Provider>
  );
}
