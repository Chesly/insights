// Never send calculator inputs, contact details or payment access tokens.
export function trackAnalytics(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return false;
  try {
    if (localStorage.getItem("ct_cookie_consent") !== "granted") return false;
    const w = window as Window & {gtag?: (...args: unknown[]) => void; dataLayer?: unknown[]};
    if (typeof w.gtag === "function") w.gtag("event", event, params);
    else if (w.dataLayer) w.dataLayer.push({event, ...params});
    else return false;
    return true;
  } catch { return false; }
}
