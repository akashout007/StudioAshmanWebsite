import Link from 'next/link'
import { EMAIL, EXTERNAL, LINKS, NAP_PARTS, SERVICES, SITE, STUDIOS } from '@/lib/site'

export default function Footer() {
  return (
    <footer>
      <div className="footer-mark" aria-hidden="true">{SITE.wordmark}</div>
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <Link href="/" className="footer-brand" aria-label="Ashman Studio, home">
              ashman<span>.</span>studio
            </Link>
            <p className="footer-tagline">
              {SITE.positioning}. We build brands from scratch, and <em>every place</em> they live.
            </p>
          </div>

          <div>
            <h2 className="footer-col-title">What we do</h2>
            <ul className="footer-links">
              {SERVICES.map((s) => (
                <li key={s.slug}><Link href={s.page}>{s.name}</Link></li>
              ))}
              <li><Link href="/delhi-ncr">Delhi NCR</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-col-title">Studio</h2>
            <ul className="footer-links">
              <li><Link href="/studio">About</Link></li>
              <li><Link href="/work">Brand stories</Link></li>
              <li><Link href="/journal">Journal</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-col-title">Get in touch</h2>
            <ul className="footer-links">
              <li><a href={`mailto:${EMAIL.work}`}>{EMAIL.work}</a></li>
              <li><a href={`mailto:${EMAIL.press}`}>{EMAIL.press}</a></li>
              <li><a href={`mailto:${EMAIL.careers}`}>{EMAIL.careers}</a></li>
              <li><a href={LINKS.whatsapp} {...EXTERNAL}>WhatsApp ↗</a></li>
              <li><a href={LINKS.instagram} {...EXTERNAL}>Instagram ↗</a></li>
              <li><a href={LINKS.linkedin} {...EXTERNAL}>LinkedIn ↗</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-locations">
          {/* The head studio line is the exact NAP string from the Google Business Profile */}
          <span>
            {NAP_PARTS.name},{' '}
            <a href={STUDIOS[0].mapsUrl} {...EXTERNAL}>{NAP_PARTS.address}<span className="sr-only"> (opens in Google Maps)</span></a>
            {' · '}<a href={NAP_PARTS.tel}>{NAP_PARTS.phone}</a>
          </span>
          <span>
            <span className="footer-locations-sep" aria-hidden="true"> · </span>
            <a href={STUDIOS[1].mapsUrl} {...EXTERNAL}>{STUDIOS[1].city}<span className="sr-only"> (opens in Google Maps)</span></a> · {STUDIOS[1].shortAddress}
          </span>
        </p>
        <span>© 2026 {SITE.name} · Founded by {SITE.founder}</span>
        <span className="center">{SITE.positioning}</span>
        <span className="right">
          <Link href="/privacy">Privacy</Link>
        </span>
      </div>
    </footer>
  )
}
