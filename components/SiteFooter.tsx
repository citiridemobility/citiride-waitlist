import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link className="brand brand--footer" href="/" aria-label="CitiRide home">
            <img src="/assets/citiride-logo.svg" alt="CitiRide" />
          </Link>
          <p>RIDE HAILING SERVICES</p>
          <div className="footer-bottom-links">
            <div className="footer-links" aria-label="Social links">
              <a
                href="https://tiktok.com/@citi_ride"
                rel="noreferrer"
                target="_blank"
                aria-label="CitiRide on TikTok"
              >
                <img src="/assets/titktok_icon.svg" alt="" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/citiridemobility"
                rel="noreferrer"
                target="_blank"
                aria-label="CitiRide on Instagram"
              >
                <img src="/assets/instagram_icon.svg" alt="" aria-hidden="true" />
              </a>
            </div>
            <nav className="footer-legal-links" aria-label="Legal information">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms-of-use">Terms of Use</Link>
            </nav>
          </div>
        </div>
        <p className="copyright">
          &copy; 2026 CITIRIDE MOBILITY NETWORK LTD. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
