"use client";
import { useEffect, useRef } from "react";

type W = Window & { orenScene?: (cv: HTMLCanvasElement) => () => void };

export default function Scene() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    const run = () => { if (!gone && ref.current) stop = (window as W).orenScene?.(ref.current); };
    let s = document.querySelector<HTMLScriptElement>('script[src="/scene.js"]');
    if ((window as W).orenScene) run();
    else {
      if (!s) { s = document.createElement("script"); s.src = "/scene.js"; document.body.appendChild(s); }
      s.addEventListener("load", run);
    }
    return () => { gone = true; s?.removeEventListener("load", run); stop?.(); };
  }, []);
  return <canvas ref={ref} id="bg" aria-hidden="true" />;
}
