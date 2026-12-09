"use client";
// Renders the Cloudflare Turnstile check when a site key is configured. Calls onToken with
// the token (or "" when it expires). Call reset() through the ref after a failed submit.
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { turnstileSiteKey } from "@/lib/turnstile";

const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let loading;
function load() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ||= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SRC; s.async = true; s.defer = true;
    s.onload = () => resolve(window.turnstile);
    s.onerror = reject;
    document.head.appendChild(s);
  });
  return loading;
}

const Turnstile = forwardRef(function Turnstile({ onToken }, ref) {
  const el = useRef(null);
  const id = useRef(null);
  useImperativeHandle(ref, () => ({ reset: () => { if (id.current != null) window.turnstile?.reset(id.current); onToken(""); } }));

  useEffect(() => {
    if (!turnstileSiteKey) return;
    let cancelled = false;
    load().then((ts) => {
      if (cancelled || !el.current) return;
      id.current = ts.render(el.current, {
        sitekey: turnstileSiteKey,
        callback: onToken,
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    }).catch(() => onToken(""));
    return () => { cancelled = true; if (id.current != null) window.turnstile?.remove(id.current); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return turnstileSiteKey ? <div ref={el} className="min-h-[65px]" /> : null;
});

export default Turnstile;
