/**
 * Fast mode skips all text animations for quick testing.
 * Enable by adding ?fast=1 to the URL.
 */
export function isFastMode(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("fast") === "1";
}

/** Returns 0 in fast mode, the original delay otherwise. */
export function fd(ms: number): number {
  return isFastMode() ? 0 : ms;
}
