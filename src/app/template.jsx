import { RevealObserver } from "../components/ui/RevealObserver";

/**
 * Re-mounts on every navigation: each page arrives with a short rise-in and
 * a sunrise-coloured progress line across the top (CSS, see globals.css),
 * and the one-shot reveal observer re-scans the new page.
 */
export default function Template({ children }) {
  return (
    <>
      <div className="hz-page-bar" aria-hidden="true" />
      <div className="hz-page">{children}</div>
      <RevealObserver />
    </>
  );
}
