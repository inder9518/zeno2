/**
 * Detects whether the current device should use the portrait phone interface.
 * Desktop / laptop / tablet browsers keep desktop layout regardless of page zoom level.
 */
export function isPhoneLayout(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  if (/Android.*Mobile|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)) {
    return true;
  }
  const isTouchOnly =
    window.matchMedia('(pointer: coarse)').matches &&
    window.matchMedia('(hover: none)').matches;
  const minScreenSide = Math.min(
    window.screen?.width || window.innerWidth,
    window.screen?.height || window.innerHeight
  );
  return isTouchOnly && minScreenSide < 768;
}
