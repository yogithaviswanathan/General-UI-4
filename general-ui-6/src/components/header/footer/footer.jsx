import './footer.css'

const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Blog', href: '#blog' },
    { label: 'Events', href: '#events' },
    { label: 'Contact Us', href: '#footer' },
]

const services = [
    'Dine-in',
    'Take way',
    'Delivery',
    'Catering',
    'Private Events',
]

const newsletter = [
    'Offer',
    'Updates',
    'announcements',
]

const handleScroll = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
    return (
        <footer className="footer" id="footer" aria-label="Site footer">

            {/* ── Main footer grid ── */}
            <div className="footer__inner">

                {/* Column 1 — Logo + legal */}
                <div className="footer__col footer__col--brand">
                    <a href="#home" className="footer__logo" onClick={e => handleScroll(e, '#home')}>
                        Logo
                    </a>
                    <div className="footer__legal">
                        <a href="#privacy" className="footer__legal-link">Privacy Policy</a>
                        <span className="footer__legal-sep">|</span>
                        <a href="#terms" className="footer__legal-link">Terms &amp; Conditions</a>
                        <span className="footer__legal-sep">|</span>
                        <a href="#refund" className="footer__legal-link">Refund Policy</a>
                    </div>
                </div>

                {/* Column 2 — Quick Links */}
                <div className="footer__col">
                    <h3 className="footer__col-title">Quick Link</h3>
                    <ul className="footer__list">
                        {quickLinks.map(link => (
                            <li key={link.label}>
                                <a
                                    href={link.href}
                                    className="footer__list-link"
                                    onClick={e => handleScroll(e, link.href)}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 3 — Services */}
                <div className="footer__col">
                    <h3 className="footer__col-title">Services</h3>
                    <ul className="footer__list">
                        {services.map(s => (
                            <li key={s}>
                                <span className="footer__list-item">{s}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 4 — Newsletter */}
                <div className="footer__col">
                    <h3 className="footer__col-title">Newsletter</h3>
                    <ul className="footer__list">
                        {newsletter.map(n => (
                            <li key={n}>
                                <span className="footer__list-item">{n}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 5 — Stay in touch */}
                <div className="footer__col footer__col--touch">
                    <h3 className="footer__touch-title">Lets Stay In Touch</h3>
                    <a
                        href="https://order.spiceheritage.com"
                        id="footer-order-btn"
                        className="footer__order-btn"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Order Online
                    </a>
                    <p className="footer__hours">
                        <strong>Mon–Sun:</strong>&nbsp; 11:00 AM – 10:00 PM
                    </p>
                </div>
            </div>

            {/* ── Copyright bar ── */}
            <div className="footer__copy">
                <p>© Power By Maghil 2026</p>
            </div>
        </footer>
    )
}
