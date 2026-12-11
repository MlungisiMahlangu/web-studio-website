'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ChevronDown, Menu, X, MessageCircle } from 'lucide-react'
import { useScrollDirection } from '@/components/ui/hooks'
import { AnnouncementBar } from '@/components/promo/announcement-bar'
import { clsx } from 'clsx'
import { STUDIO_WHATSAPP } from '@/lib/constants'

const serviceLinks = [
  { label: 'Website Design & Development', href: '/pricing' },
  { label: 'Monthly Website Plans', href: '/website-care-management' },
]

const navLinks = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Process', href: '/process' },
  { label: 'FAQ', href: '/faq' },
]

export default function Navbar({ promoActive = false }: { promoActive?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const { scrollDirection, scrollY } = useScrollDirection()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!servicesOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setServicesOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [servicesOpen])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  const isHidden = scrollDirection === 'down' && scrollY > 400 && !menuOpen     
  const isScrolled = mounted && scrollY > 10

  return (
    <>
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ease-out-expo',
          mounted && isHidden && '-translate-y-full',
        )}
      >
        {promoActive && <AnnouncementBar />}
        <div className={clsx(
          'bg-white/95 backdrop-blur-xl transition-colors duration-300',
          isScrolled ? 'border-b border-line' : 'border-b border-transparent',  
        )}>
          <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-8 py-4 sm:px-10" aria-label="Main navigation">
            <Link href="/" className="flex items-center gap-2.5 group" aria-label="WEB-IN home">
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-navy leading-none">WEB-IN</span>
                <span className="text-[9px] font-semibold uppercase text-muted leading-none mt-0.5" style={{ letterSpacing: '0.18em' }}>Digital Studio</span>   
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setServicesOpen(false)
                  }
                }}
              >
                <button
                  type="button"
                  className="flex items-center gap-1.5 text-sm font-medium text-body hover:text-navy transition-colors duration-200"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  onClick={() => setServicesOpen((open) => !open)}
                >
                  Services
                  <ChevronDown
                    size={14}
                    className={clsx('transition-transform duration-200', servicesOpen && 'rotate-180')}
                  />
                </button>
                <div
                  id="services-menu"
                  inert={!servicesOpen}
                  aria-hidden={!servicesOpen}
                  className={clsx(
                    'absolute left-0 top-full pt-4 w-72 transition-all duration-200',
                    servicesOpen
                      ? 'opacity-100 translate-y-0 pointer-events-auto'
                      : 'opacity-0 -translate-y-1 pointer-events-none',
                  )}
                >
                  <div className="rounded-2xl border border-line bg-white shadow-xl p-2">
                    {serviceLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setServicesOpen(false)}
                        className="block rounded-xl px-3 py-2.5 text-sm text-body hover:text-navy hover:bg-surface transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                    <div className="mt-1 border-t border-line pt-1">
                      <Link
                        href="/pricing"
                        onClick={() => setServicesOpen(false)}
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-brand hover:bg-surface transition-colors"
                      >
                        All services and prices
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-sm font-medium text-body hover:text-navy transition-colors duration-200 after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-brand after:transition-all after:duration-200 after:w-0 hover:after:w-full"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/contact"
                className={clsx(
                  'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ease-out-expo',
                  'bg-brand text-white hover:bg-brand-hover',
                  'focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2',
                )}
              >
                Start Your Project
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <button
              ref={menuButtonRef}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full border border-line transition-colors hover:bg-surface"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile menu slide-over */}
      <div
        className={clsx(
          'fixed inset-0 z-40 lg:hidden transition-all duration-300 ease-out-expo',
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        )}
        inert={!menuOpen}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <div
          className={clsx(
            'absolute inset-0 bg-black/20 transition-opacity duration-300',     
            menuOpen ? 'opacity-100' : 'opacity-0',
          )}
          onClick={() => setMenuOpen(false)}
        />
        {/* Panel */}
        <div
          className={clsx(
            'absolute top-0 right-0 flex h-full w-[85%] max-w-[360px] flex-col bg-white shadow-xl transition-transform duration-300 ease-out-expo',
            menuOpen ? 'translate-x-0' : 'translate-x-full',
          )}
          style={{ paddingTop: 'var(--promo-bar-h)' }}
        >
          <div className="flex shrink-0 items-center justify-between px-6 py-5 border-b border-line">
            <div className="flex flex-col">
              <span className="text-lg font-extrabold tracking-tight text-navy leading-none">WEB-IN</span>
              <span className="text-[9px] font-semibold uppercase text-muted leading-none mt-0.5" style={{ letterSpacing: '0.18em' }}>Digital Studio</span>     
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-line"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>
          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-6">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((open) => !open)}
              className="flex items-center justify-between text-base font-medium text-body hover:text-navy hover:bg-surface rounded-xl px-4 py-3 transition-all duration-200"
              aria-expanded={mobileServicesOpen}
              aria-controls="mobile-services-menu"
            >
              Services
              <ChevronDown
                size={16}
                className={clsx('transition-transform duration-200', mobileServicesOpen && 'rotate-180')}
              />
            </button>
            {mobileServicesOpen && (
              <div id="mobile-services-menu" className="flex flex-col gap-1 pb-2">
                {serviceLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      setMenuOpen(false)
                      setMobileServicesOpen(false)
                    }}
                    className="rounded-xl px-4 py-2.5 pl-7 text-sm text-body hover:text-navy hover:bg-surface transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/pricing"
                  onClick={() => {
                    setMenuOpen(false)
                    setMobileServicesOpen(false)
                  }}
                  className="rounded-xl px-4 py-2.5 pl-7 text-sm font-medium text-brand hover:bg-surface transition-all duration-200"
                >
                  All services and prices
                </Link>
              </div>
            )}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-base font-medium text-body hover:text-navy hover:bg-surface rounded-xl px-4 py-3 transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex shrink-0 flex-col gap-3 border-t border-line p-6">
            <a
              href={`https://wa.me/${STUDIO_WHATSAPP}`}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full border border-line text-navy px-6 py-3.5 text-sm font-medium transition-colors hover:bg-surface"
            >
              <MessageCircle size={16} /> WhatsApp Us
            </a>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-brand text-white px-6 py-3.5 text-sm font-medium transition-colors hover:bg-brand-hover"
            >
              Start Your Project <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
