import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Menu, Phone } from 'lucide-react'
import { navigation, site } from '../data/site'
import { MobileNav } from './MobileNav'

const menuKey = (label: string) => label.toLowerCase()

export function Header() {
  const [menu, setMenu] = useState<{ key: string; route: string } | null>(null)
  const [mobileRoute, setMobileRoute] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const routeKey = location.key

  const isHero = (() => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, '')
    return location.pathname === '/' || location.pathname === base || location.pathname === `${base}/`
  })()

  const openMenu = menu && menu.route === routeKey ? menu.key : null
  const mobileOpen = mobileRoute === routeKey

  const setOpenMenu = (key: string | null) => {
    setMenu(key ? { key, route: routeKey } : null)
  }

  const openMobile = () => setMobileRoute(routeKey)
  const closeMobile = () => setMobileRoute(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!openMenu) return

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (headerRef.current && headerRef.current.contains(target)) return
      setMenu(null)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenu(null)
        const trigger = document.getElementById(`nav-trigger-${openMenu}`)
        trigger?.focus()
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openMenu])

  const aside =
    openMenu === 'solutions'
      ? {
          eyebrow: 'Start here',
          title: 'Not sure where to start?',
          text: 'Tell us what your business needs and the team can help you find the right solution.',
          to: '/request-a-quote',
          linkLabel: 'Request a quote',
          image: '/images/office-lounge-600.webp',
          imageAlt: 'A furnished lounge area in a modern office',
        }
      : {
          eyebrow: 'Catalogues',
          title: 'Browse the ranges.',
          text: 'Explore published Officepoint, Veda and furniture catalogues as PDF files.',
          to: '/catalogues',
          linkLabel: 'View catalogues',
          image: '/images/official-sai-stationery-0000-stationery-1-400.webp',
          imageAlt: 'Coloured stationery arranged on a surface',
        }

  return (
    <>
      <header ref={headerRef} className={`site-header${scrolled ? ' is-scrolled' : ''}${isHero ? ' header--hero' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="SAI Office Kenya — home">
            <img
              src="/brands/sai-office-logo.png"
              alt="SAI Office Kenya"
              width="208"
              height="63"
            />
          </Link>

          <nav className="desktop-nav" aria-label="Primary">
            <ul>
              {navigation.map((item) => {
                if (item.groups) {
                  const key = menuKey(item.label)
                  const isOpen = openMenu === key
                  return (
                    <li key={item.label} className="nav-item">
                      <button
                        id={`nav-trigger-${key}`}
                        type="button"
                        className="nav-trigger"
                        aria-haspopup="true"
                        aria-expanded={isOpen}
                        aria-controls={`nav-panel-${key}`}
                        onClick={() => setOpenMenu(isOpen ? null : key)}
                      >
                        {item.label}
                        <ChevronDown size={14} aria-hidden="true" />
                      </button>

                      {isOpen && (
                        <div className="mega" id={`nav-panel-${key}`}>
                          <div className="mega__grid">
                            {item.groups.map((group) => (
                              <div key={group.title}>
                                <p className="mega__title">{group.title}</p>
                                {group.links.map((link) => (
                                  <Link
                                    key={link.label}
                                    to={link.to}
                                    className="mega__link"
                                    onClick={() => setOpenMenu(null)}
                                  >
                                    <strong>{link.label}</strong>
                                    {link.description && <span>{link.description}</span>}
                                  </Link>
                                ))}
                              </div>
                            ))}

                            <div className="mega__aside">
                              <img
                                src={aside.image}
                                alt={aside.imageAlt}
                                className="mega__image"
                                width="300"
                                height="169"
                                loading="lazy"
                              />
                              <p className="eyebrow">{aside.eyebrow}</p>
                              <h3>{aside.title}</h3>
                              <p>{aside.text}</p>
                              <Link
                                to={aside.to}
                                className="link-arrow"
                                onClick={() => setOpenMenu(null)}
                              >
                                {aside.linkLabel}
                                <ArrowUpRight size={16} aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </li>
                  )
                }

                if (item.children) {
                  const key = menuKey(item.label)
                  const isOpen = openMenu === key
                  return (
                    <li key={item.label} className="nav-item">
                      <button
                        id={`nav-trigger-${key}`}
                        type="button"
                        className="nav-trigger"
                        aria-haspopup="true"
                        aria-expanded={isOpen}
                        aria-controls={`nav-panel-${key}`}
                        onClick={() => setOpenMenu(isOpen ? null : key)}
                      >
                        {item.label}
                        <ChevronDown size={14} aria-hidden="true" />
                      </button>

                      {isOpen && (
                        <div className="dropdown" id={`nav-panel-${key}`}>
                          {item.children.map((child) => (
                            <Link
                              key={child.to}
                              to={child.to}
                              onClick={() => setOpenMenu(null)}
                            >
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
                    <NavLink
                      to={item.to ?? '/'}
                      className={({ isActive }) =>
                        `nav-trigger nav-trigger--link${isActive ? ' is-active' : ''}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <a className="header-phone" href={site.phoneHref}>
              <Phone size={15} aria-hidden="true" />
              <span>{site.phone}</span>
            </a>
            <Link to="/request-a-quote" className="btn btn--primary btn--sm">
              Request a quote
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={openMobile}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>

      {mobileOpen && <MobileNav onClose={closeMobile} />}
    </>
  )
}
