// Pointer effects are enhancements; never change the interactive hit target.
const query = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
export function magneticMove(event) {
  if (event.pointerType !== "mouse" || !window.matchMedia(query).matches) return;
  const node = event.currentTarget;
  const rect = node.getBoundingClientRect();
  node.style.setProperty("--magnet-x", `${Math.max(-9,Math.min(9,(event.clientX-rect.left-rect.width/2)*.15))}px`);
  node.style.setProperty("--magnet-y", `${Math.max(-9,Math.min(9,(event.clientY-rect.top-rect.height/2)*.15))}px`);
}
export function magneticReset(event) {
  event.currentTarget.style.removeProperty("--magnet-x");
  event.currentTarget.style.removeProperty("--magnet-y");
}
