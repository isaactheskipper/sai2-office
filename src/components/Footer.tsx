import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { footerNav, site } from '../data/site'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Link to="/" className="footer-brand__logo" aria-label="SAI Office Kenya — home">
            <img src="/brands/sai-office-logo.png" alt="SAI Office Kenya" width="208" height="63" />
          </Link>
          <p>
            Business technology, office essentials and workplace solutions from a Nairobi-based
            partner established in 1994. Part of the Ramco Group.
          </p>
          <div className="footer-contact">
            <span>
              <MapPin size={15} aria-hidden="true" />
              <span>
                The Odyssey, 8th &amp; 9th Floor
                <br />
                No. 84 Muthithi Road, Westlands
                <br />
                Nairobi, Kenya
              </span>
            </span>
            <a href={site.phoneHref}>
              <Phone size={15} aria-hidden="true" />
              {site.phone}
            </a>
            <a href={site.emailHref}>
              <Mail size={15} aria-hidden="true" />
              {site.email}
            </a>
          </div>
        </div>

        <div className="footer-cols">
          {footerNav.map((group) => (
            <div className="footer-col" key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <p className="footer-disclaimer">
          Independent redesign concept. This website is not affiliated with, endorsed by, or
          authorised by SAI Office. Company details, catalogue files and brand relationships are
          presented as published on sai-office.com and should be confirmed with SAI Office before
          use.
        </p>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} SAI Office Kenya. Independent concept, for demonstration.
          </span>
          <div className="footer-bottom__links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/request-a-quote">Request a quote</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
