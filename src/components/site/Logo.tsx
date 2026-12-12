/** The RobotAI logo (brain + circuit). Same file as the browser-tab icon: public/favicon.svg. */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return <img src="/favicon.svg?v=2" alt="" aria-hidden="true" className={`shrink-0 ${className}`} />;
}
