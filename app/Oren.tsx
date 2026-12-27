"use client";
import { useEffect } from "react";
import { markup } from "./markup";

export type Boot = { SLUG?: string; LOCKED?: boolean; START?: "edit"; ME?: string; TO?: string };

export default function Oren(boot: Boot) {
  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    if (w.orenLoaded) return;
    Object.assign(w, boot, { orenLoaded: true });
    const s = document.createElement("script");
    s.src = "/oren.js";
    document.body.appendChild(s);
  }, [boot]);
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
