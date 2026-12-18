// Local-only replacements for Next navigation and analytics; no upstream writes.
import type { ImgHTMLAttributes } from "react";
export const useRouter = () => ({
  push: (path: string) => location.assign(path),
  replace: (path: string) => location.replace(path),
});
export const usePathname = () =>
  typeof location === "undefined" ? "" : location.pathname;
export const useSearchParams = () => new URLSearchParams();
export const trackEvent = () => undefined;
export const recordEntertainmentActivity = () => undefined;
export default function Image({
  unoptimized,
  priority,
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & {
  unoptimized?: boolean;
  priority?: boolean;
}) {
  void unoptimized;
  void priority;
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={props.alt ?? ""} />;
}
// Only the local document chrome is substituted. Mental122.Session owns progress and scoring.
export function QuestionnaireTakeSession({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main style={{ maxWidth: 800, margin: "auto", padding: "6vw 4vw" }}>
      {children}
    </main>
  );
}
