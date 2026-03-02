import './home.css'
import { PartyPopper, CookingPot, Leaf, Wifi, ExternalLink, ChevronRight } from 'lucide-react'
import bgHome from '../../assets/bg-home.png'
import imgAbout from '../../assets/img-about.png'
import menu1 from '../../assets/menu-1.png'
import menu2 from '../../assets/menu-2.png'
import menu3 from '../../assets/menu-3.png'
import event1 from '../../assets/event-1.png'
import event2 from '../../assets/event-2.png'
import event3 from '../../assets/event-3.png'
import event4 from '../../assets/event-4.png'
import gal1 from '../../assets/gal-1.png'
import gal2 from '../../assets/gal-2.png'
import gal3 from '../../assets/gal-3.png'
import gal4 from '../../assets/gal-4.png'
import gal5 from '../../assets/gal-5.png'
import gal6 from '../../assets/gal-6.png'
import gal7 from '../../assets/gal-7.png'
import gal8 from '../../assets/gal-8.png'
import gal9 from '../../assets/gal-9.png'

/* ── Hero ───────────────────────────────────────────── */
function Hero() {
    const handleOurStory = () => {
        const el = document.getElementById('about')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
    const handleExploreMore = () => {
        const el = document.getElementById('menu')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section
            id="home"
            className="hero"
            style={{ backgroundImage: `url(${bgHome})` }}
            aria-label="Hero"
        >
            <div className="hero__card">
                <p className="hero__sub">AUTHENTIC</p>
                <h1 className="hero__title">INDIAN FLAVORS</h1>
                <div className="hero__actions">
                    <button
                        id="hero-story-btn"
                        className="hero__btn hero__btn--filled"
                        onClick={handleOurStory}
                    >
                        Our Story
                    </button>
                    <button
                        id="hero-explore-btn"
                        className="hero__btn hero__btn--outline"
                        onClick={handleExploreMore}
                    >
                        Explore More
                    </button>
                </div>
            </div>
        </section>
    )
}

/* ── About ──────────────────────────────────────────── */
function About() {
    const handleAboutStory = () => {
        alert('Our Story — coming soon!')
    }

    return (
        <section id="about" className="about" aria-label="About Us">
            <div className="about__card">
                {/* Circular image bleeding from left */}
                <div className="about__img-wrap">
                    <img
                        src={imgAbout}
                        alt="Spice Heritage Indian Kitchen — traditional thali"
                        className="about__img"
                    />
                </div>

                {/* Text content */}
                <div className="about__content">
                    <h2 className="about__title">
                        Spice Heritage Indian Kitchen
                    </h2>
                    <p className="about__desc">
                        Welcome to Spice Heritage Indian Kitchen, where tradition meets
                        taste. We bring authentic Indian flavors to the USA using
                        traditional recipes, fresh ingredients, and aromatic spices.
                    </p>
                    <button
                        id="about-story-btn"
                        className="about__btn"
                        onClick={handleAboutStory}
                    >
                        OUR STORY&nbsp;&nbsp;→
                    </button>
                </div>
            </div>
        </section>
    )
}

/* ── Menu ──────────────────────────────────────────── */
const menuItems = [
    {
        id: 'appetizers',
        img: menu1,
        alt: 'Appetizers — South Indian street food starters',
        title: 'APPETIZERS',
        desc: 'Our appetizers are inspired by the timeless street foods and home-style starters of South India. Each dish is freshly prepared using traditional spices, quality ingredients.',
    },
    {
        id: 'entrees',
        img: menu2,
        alt: 'Entrees — aromatic rice and curry dishes',
        title: 'ENTREES',
        desc: 'Our appetizers are inspired by the timeless street foods and home-style starters of South India. Each dish is freshly prepared using traditional spices, quality ingredients.',
    },
    {
        id: 'desserts',
        img: menu3,
        alt: 'Desserts — traditional Indian sweets',
        title: 'DESSERTS',
        desc: 'Our appetizers are inspired by the timeless street foods and home-style starters of South India. Each dish is freshly prepared using traditional spices, quality ingredients.',
    },
]

const menuFeatures = [
    { icon: <CookingPot size={22} />, label: 'Indian Flavors' },
    { icon: <Leaf size={22} />, label: 'Fresh Food' },
    { icon: <Wifi size={22} />, label: 'Free Wifi' },
    { icon: <PartyPopper size={22} />, label: 'Events & Catering' },
]

/* ── Events ─────────────────────────────────────────── */
const eventItems = [
    {
        id: 'event-1',
        img: event1,
        alt: 'Sahib BBQ in Mindspace — Indian barbeque event',
    },
    {
        id: 'event-2',
        img: event2,
        alt: 'Bombay Kitchen — Flavor of the Week: Cashewlicious Lamb Korma',
    },
    {
        id: 'event-3',
        img: event3,
        alt: 'Eat Street Food Festival 2021 — Jio Garden, BKC Mumbai',
    },
    {
        id: 'event-4',
        img: event4,
        alt: 'Shahi Paneer — Follow the True Taste of Darbhanga',
    },
]

function Events() {
    return (
        <section id="events" className="events" aria-label="Events">
            <div className="events__inner">
                <h2 className="events__heading">Events</h2>

                <div className="events__grid">
                    {eventItems.map((ev) => (
                        <div key={ev.id} className="events__card">
                            <img
                                src={ev.img}
                                alt={ev.alt}
                                className="events__card-img"
                            />
                            <button
                                id={`event-link-${ev.id}`}
                                className="events__card-link"
                                aria-label="Open event"
                            >
                                <ExternalLink size={16} />
                            </button>
                        </div>
                    ))}
                </div>

                <button id="events-more-btn" className="events__more-btn">
                    MORE EVENTS <ChevronRight size={18} />
                </button>
            </div>
        </section>
    )
}

function Menu() {
    return (
        <section id="menu" className="menu" aria-label="Our Menu">
            <div className="menu__inner">
                <h2 className="menu__heading">Menu</h2>

                <div className="menu__grid">
                    {menuItems.map((item) => (
                        <div key={item.id} className="menu__card">
                            <div className="menu__card-img-wrap">
                                <img
                                    src={item.img}
                                    alt={item.alt}
                                    className="menu__card-img"
                                />
                            </div>
                            <h3 className="menu__card-title">{item.title}</h3>
                            <p className="menu__card-desc">{item.desc}</p>
                            <button
                                id={`menu-view-${item.id}`}
                                className="menu__card-btn"
                            >
                                VIEW MORE&nbsp;&nbsp;→
                            </button>
                        </div>
                    ))}
                </div>

                {/* Features bar */}
                <div className="menu__features">
                    {menuFeatures.map((f) => (
                        <div key={f.label} className="menu__feature">
                            <span className="menu__feature-icon">{f.icon}</span>
                            <span className="menu__feature-label">{f.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ── Gallery ────────────────────────────────────────── */
const galleryImages = [
    { id: 'g1', src: gal1, alt: 'Crispy fried chicken drumsticks' },
    { id: 'g2', src: gal2, alt: 'Grilled tandoori chicken on slate' },
    { id: 'g3', src: gal3, alt: 'South Indian filter coffee in brass tumbler' },
    { id: 'g4', src: gal4, alt: 'Gulab jamun in traditional brass bowl' },
    { id: 'g5', src: gal5, alt: 'Golden samosa with lime and coriander' },
    { id: 'g6', src: gal6, alt: 'Indo-Chinese chicken on white plate' },
    { id: 'g7', src: gal7, alt: 'Chicken curry in iron kadai' },
    { id: 'g8', src: gal8, alt: 'Tamarind chutney on banana leaf' },
    { id: 'g9', src: gal9, alt: 'Full South Indian thali spread' },
]

function Gallery() {
    return (
        <section id="gallery" className="gallery" aria-label="Food Gallery">
            <div className="gallery__inner">
                <h2 className="gallery__heading">Gallery</h2>

                <div className="gallery__grid">
                    {galleryImages.map((img) => (
                        <div
                            key={img.id}
                            className={`gallery__cell gallery__cell--${img.id}`}
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="gallery__img"
                                loading="lazy"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ── Reservation ─────────────────────────────────────── */
function Reservation() {
    return (
        <section id="reservation" className="res" aria-label="Make a Reservation">
            <div className="res__inner">
                <h2 className="res__heading">MAKE RESERVATION</h2>

                <form className="res__form" onSubmit={e => { e.preventDefault(); alert("Booking received! We'll be in touch.") }}>
                    <input
                        id="res-name"
                        type="text"
                        className="res__input"
                        placeholder="Name"
                        required
                    />
                    <input
                        id="res-email"
                        type="email"
                        className="res__input"
                        placeholder="Email ID"
                        required
                    />
                    <input
                        id="res-phone"
                        type="tel"
                        className="res__input"
                        placeholder="Phone Number"
                        required
                    />
                    <div className="res__select-wrap">
                        <select id="res-persons" className="res__select" defaultValue="">
                            <option value="" disabled>Persons</option>
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                                <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'Persons'}</option>
                            ))}
                        </select>
                        <span className="res__select-arrow">&#8964;</span>
                    </div>
                    <div className="res__select-wrap">
                        <select id="res-time" className="res__select" defaultValue="09:00 am">
                            {['09:00 am', '10:00 am', '11:00 am', '12:00 pm', '01:00 pm', '02:00 pm',
                                '03:00 pm', '04:00 pm', '05:00 pm', '06:00 pm', '07:00 pm', '08:00 pm',
                                '09:00 pm', '10:00 pm'].map(t => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                        </select>
                        <span className="res__select-arrow">&#8964;</span>
                    </div>
                    <button id="res-submit" type="submit" className="res__btn">
                        BOOK NOW &nbsp;&#8594;
                    </button>
                </form>
            </div>
        </section>
    )
}

/* ── Home Page ──────────────────────────────────────── */
export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <Menu />
            <Events />
            <Gallery />
            <Reservation />
        </>
    )
}

