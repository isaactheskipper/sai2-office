import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone, Plus, X } from 'lucide-react'
import { navigation, site } from '../data/site'

export function MobileNav({ onClose }: { onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    document.body.classList.add('nav-open')
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null)

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('nav-open')
      previous?.focus()
    }
  }, [])

  return (
    <div
      ref={panelRef}
      className="mobile-nav"
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className="mobile-nav__head">
        <Link to="/" onClick={onClose} aria-label="SAI Office Kenya — home">
          <img src="/brands/sai-office-logo.png" alt="SAI Office Kenya" width="208" height="63" />
        </Link>
        <button
          ref={closeRef}
          type="button"
          className="mobile-nav__close"
          aria-label="Close menu"
          onClick={onClose}
        >
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="mobile-nav__body">
        <nav aria-label="Mobile primary">
          <ul className="mobile-nav__list">
            {navigation.map((item) => {
              if (item.groups) {
                const key = item.label.toLowerCase()
                const isOpen = expanded === key
                const links = item.groups.flatMap((group) => group.links)
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      className="mobile-nav__trigger"
                      aria-expanded={isOpen}
                      aria-controls={`mobile-panel-${key}`}
                      onClick={() => setExpanded(isOpen ? null : key)}
                    >
                      {item.label}
                      <Plus size={18} aria-hidden="true" />
                    </button>
                    {isOpen && (
                      <div className="mobile-nav__sub" id={`mobile-panel-${key}`}>
                        {item.to && (
                          <Link to={item.to} onClick={onClose}>
                            View all {item.label.toLowerCase()}
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </Link>
                        )}
                        {links.map((link) => (
                          <Link key={`${link.label}-${link.to}`} to={link.to} onClick={onClose}>
                            {link.label}
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                )
              }

              if (item.children) {
                const key = item.label.toLowerCase()
                const isOpen = expanded === key
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      className="mobile-nav__trigger"
                      aria-expanded={isOpen}
                      aria-controls={`mobile-panel-${key}`}
                      onClick={() => setExpanded(isOpen ? null : key)}
                    >
                      {item.label}
                      <Plus size={18} aria-hidden="true" />
                    </button>
                    {isOpen && (
                      <div className="mobile-nav__sub" id={`mobile-panel-${key}`}>
                        {item.children.map((child) => (
                          <Link key={child.to} to={child.to} onClick={onClose}>
                            {child.label}
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                )
              }

              return (
                <li key={item.label}>
                  <Link to={item.to ?? '/'} className="mobile-nav__link" onClick={onClose}>
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mobile-nav__foot">
          <Link to="/request-a-quote" className="btn btn--primary btn--block" onClick={onClose}>
            Request a quote
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <div className="mobile-nav__contact">
            <a href={site.phoneHref}>
              <Phone size={16} aria-hidden="true" />
              {site.phone}
            </a>
            <a href={site.emailHref}>
              <Mail size={16} aria-hidden="true" />
              {site.email}
            </a>
            <span>
              <MapPin size={16} aria-hidden="true" />
              The Odyssey, Westlands, Nairobi
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
