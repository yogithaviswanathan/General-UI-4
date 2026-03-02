import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import './header.css'

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Events', href: '#events' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reservation', href: '#reservation' },
    { label: 'Contact Us', href: '#footer' },
]

export default function Header() {
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    /* shadow on scroll */
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    /* Lock body scroll when sidebar is open */
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [open])

    /* close sidebar on link click */
    const handleLink = (e, href) => {
        e.preventDefault()
        setOpen(false)
        const el = document.querySelector(href)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <>
            <header className={`header${scrolled ? ' header--scrolled' : ''}`} id="header">
                <div className="header__inner">
                    {/* Logo */}
                    <a href="#home" className="header__logo" onClick={e => handleLink(e, '#home')}>
                        Logo
                    </a>

                    {/* Desktop + Tablet pill nav */}
                    <nav className="header__nav" aria-label="Main navigation">
                        <ul className="header__nav-list">
                            {navLinks.map(link => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="header__nav-link"
                                        onClick={e => handleLink(e, link.href)}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Hamburger — mobile ONLY (≤600px) */}
                    <button
                        className="header__burger"
                        onClick={() => setOpen(o => !o)}
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        aria-expanded={open}
                        id="header-burger-btn"
                    >
                        <Menu size={26} />
                    </button>
                </div>
            </header>

            {/* ── Mobile Sidebar ── */}
            {/* Overlay */}
            <div
                className={`sidebar__overlay${open ? ' sidebar__overlay--visible' : ''}`}
                onClick={() => setOpen(false)}
                aria-hidden="true"
            />

            {/* Sidebar panel */}
            <aside
                className={`sidebar${open ? ' sidebar--open' : ''}`}
                aria-label="Mobile sidebar navigation"
            >
                {/* Sidebar header: logo + close */}
                <div className="sidebar__head">
                    <span className="sidebar__logo">Logo</span>
                    <button
                        className="sidebar__close"
                        onClick={() => setOpen(false)}
                        aria-label="Close sidebar"
                        id="sidebar-close-btn"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Divider */}
                <div className="sidebar__divider" />

                {/* Nav links */}
                <nav>
                    <ul className="sidebar__list">
                        {navLinks.map((link, i) => (
                            <li key={link.label} style={{ '--i': i }}>
                                <a
                                    href={link.href}
                                    className="sidebar__link"
                                    onClick={e => handleLink(e, link.href)}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>
        </>
    )
}
