import { createContext, useContext, useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clock3,
  ExternalLink,
  Facebook,
  FileText,
  Hammer,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MoveRight,
  PackageOpen,
  Phone,
  Recycle,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Truck,
  X,
} from 'lucide-react';

type NavContextValue = { navigate: (href: string) => void };
const NavigationContext = createContext<NavContextValue | null>(null);

const images = {
  hero: 'https://images.pexels.com/photos/39037921/pexels-photo-39037921.jpeg?auto=compress&cs=tinysrgb&w=1800',
  furniture: 'https://images.pexels.com/photos/7464712/pexels-photo-7464712.jpeg?auto=compress&cs=tinysrgb&w=1000',
  loading: 'https://images.pexels.com/photos/5933476/pexels-photo-5933476.jpeg?auto=compress&cs=tinysrgb&w=1000',
  yard: 'https://images.pexels.com/photos/9620215/pexels-photo-9620215.jpeg?auto=compress&cs=tinysrgb&w=1000',
  branch: 'https://images.pexels.com/photos/34581908/pexels-photo-34581908.jpeg?auto=compress&cs=tinysrgb&w=1000',
  home: 'https://images.pexels.com/photos/8134845/pexels-photo-8134845.jpeg?auto=compress&cs=tinysrgb&w=1600',
  house: 'https://images.pexels.com/photos/8134821/pexels-photo-8134821.jpeg?auto=compress&cs=tinysrgb&w=1000',
  garage: 'https://images.pexels.com/photos/15828484/pexels-photo-15828484.jpeg?auto=compress&cs=tinysrgb&w=1000',
  workshop: 'https://images.pexels.com/photos/11382360/pexels-photo-11382360.jpeg?auto=compress&cs=tinysrgb&w=1000',
  texas: 'https://images.pexels.com/photos/33282813/pexels-photo-33282813.jpeg?auto=compress&cs=tinysrgb&w=1000',
};

const serviceItems = [
  { title: 'Junk Removal', slug: 'junk-removal', icon: Trash2, image: images.loading, text: 'Household clutter, miscellaneous items, and the things taking up your valuable space.' },
  { title: 'Furniture Removal', slug: 'furniture-removal', icon: Truck, image: images.furniture, text: 'Couches, mattresses, tables, chairs, and bulky items ready for a new home.' },
  { title: 'Debris Removal', slug: 'debris-removal', icon: Hammer, image: images.branch, text: 'Leftover materials, wood scraps, and general property debris cleared away.' },
  { title: 'Property Cleanouts', slug: 'property-cleanouts', icon: PackageOpen, image: images.garage, text: 'Garages, storage spaces, homes, and properties brought back to order.' },
  { title: 'Yard Waste Removal', slug: 'yard-waste-removal', icon: Leaf, image: images.yard, text: 'Branches, brush, leaves, clippings, and outdoor debris removed with care.' },
  { title: 'Free Quotes', slug: 'free-quotes', icon: FileText, image: images.home, text: 'Tell us what needs to go and get a clear conversation started about your project.' },
];

const galleryItems = [
  { title: 'Truck & Load Out', category: 'Junk Removal', image: images.hero, caption: 'Professional removal photography' },
  { title: 'Bulky Furniture', category: 'Furniture Removal', image: images.furniture, caption: 'Professional removal photography' },
  { title: 'Property Debris', category: 'Debris Removal', image: images.branch, caption: 'Professional removal photography' },
  { title: 'Garage Cleanout', category: 'Property Cleanouts', image: images.garage, caption: 'Cleanup inspiration' },
  { title: 'Outdoor Cleanup', category: 'Yard Waste', image: images.yard, caption: 'Professional cleanup photography' },
  { title: 'Fresh Start', category: 'Property Cleanouts', image: images.home, caption: 'Clean space inspiration' },
  { title: 'Loading Day', category: 'Junk Removal', image: images.loading, caption: 'Professional removal photography' },
  { title: 'Clear Path', category: 'Yard Waste', image: images.texas, caption: 'Outdoor cleanup inspiration' },
];

const faqs = [
  { question: 'What areas does Rose Removal serve?', answer: 'Rose Removal serves Whitney, Blum, Rio Vista, and surrounding Central Texas communities. Contact us to confirm availability for your property.' },
  { question: 'How do I request a free quote?', answer: 'Call (254) 266-1053 or use the quote form to share what needs to be removed. A few details about the items and property help us understand your project.' },
  { question: 'What can I have removed?', answer: 'We discuss household junk, furniture, property debris, garage cleanouts, and yard waste. Because every project is different, please contact us about specific items before scheduling.' },
  { question: 'Do I need to move everything outside first?', answer: 'No. Tell us where the items are and we can discuss the removal approach when you request your quote.' },
];

function useNavigate(): ((href: string) => void) {
  const context = useContext(NavigationContext);
  if (!context) throw new Error('Navigation context is unavailable');
  return context.navigate;
}

function SiteLink({ href, children, className = '', onClick }: { href: string; children: ReactNode; className?: string; onClick?: () => void }) {
  const navigate = useNavigate();
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith('/')) {
      event.preventDefault();
      navigate(href);
    }
    onClick?.();
  };
  return <a href={href} className={className} onClick={handleClick}>{children}</a>;
}

function Logo({ compact = false }: { compact?: boolean }) {
  return <img className={compact ? 'brand-logo brand-logo--compact' : 'brand-logo'} src="https://cdn.builder.io/api/v1/image/assets%2F310454300a8b4346a8cf99b686eb1233%2F80081f4aa8504f97b1586a7db30b0c00?format=webp&width=800&height=1200" alt="Rose Removal" />;
}

function Loader() {
  return (
    <div className="loader" aria-label="Loading Rose Removal">
      <div className="loader__ring"><Logo compact /></div>
      <div className="loader__line"><span /></div>
      <p>QUALITY JUNK REMOVAL · DONE RIGHT</p>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/gallery', 'Our Work'], ['/contact', 'Contact']];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container header-inner">
        <SiteLink href="/" className="header-brand" onClick={() => setMenuOpen(false)}><Logo /></SiteLink>
        <nav className={`desktop-nav ${menuOpen ? 'desktop-nav--open' : ''}`} aria-label="Primary navigation">
          {links.map(([href, label]) => <SiteLink key={href} href={href} className="nav-link" onClick={() => setMenuOpen(false)}>{label}</SiteLink>)}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href="tel:+12542661053"><Phone size={15} /> <span>Call us</span></a>
          <SiteLink href="/contact" className="button button--small button--red" onClick={() => setMenuOpen(false)}>Get a quote <ArrowUpRight size={16} /></SiteLink>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <div className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}>
        {links.map(([href, label]) => <SiteLink key={href} href={href} className="mobile-nav-link" onClick={() => setMenuOpen(false)}>{label}<ArrowRight size={17} /></SiteLink>)}
        <a className="mobile-call" href="tel:+12542661053" onClick={() => setMenuOpen(false)}><Phone size={17} /> (254) 266-1053</a>
      </div>
    </header>
  );
}

function Footer() {
  const serviceLinks = serviceItems.slice(0, 5);
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Logo />
          <p>Your local solution for junk removal, furniture hauling, debris removal, and property cleanouts throughout Whitney, Blum, and Rio Vista, Texas.</p>
          <a className="social-link" href="https://www.facebook.com/share/p/14zNVjpJ2MG/" target="_blank" rel="noopener noreferrer"><Facebook size={17} /> Follow on Facebook <ExternalLink size={13} /></a>
        </div>
        <div className="footer-col"><h3>Explore</h3><SiteLink href="/">Home</SiteLink><SiteLink href="/about">About us</SiteLink><SiteLink href="/services">Services</SiteLink><SiteLink href="/gallery">Our work</SiteLink><SiteLink href="/contact">Contact</SiteLink></div>
        <div className="footer-col"><h3>Services</h3>{serviceLinks.map((item) => <SiteLink key={item.slug} href="/services">{item.title}</SiteLink>)}<SiteLink href="/contact">Free quotes</SiteLink></div>
        <div className="footer-col footer-contact"><h3>Talk to us</h3><a href="tel:+12542661053"><Phone size={15} /> (254) 266-1053</a><span><MapPin size={15} /> Whitney · Blum · Rio Vista</span><a href="mailto:hello@roseremoval.com"><Mail size={15} /> hello@roseremoval.com</a></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 Rose Removal. All Rights Reserved.</span><div><SiteLink href="/privacy">Privacy Policy</SiteLink><span className="footer-credit">Made By <a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Vizentra Solutions</a></span></div></div>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const onScroll = () => setVisible(window.scrollY > 500); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  return <button className={`back-top ${visible ? 'back-top--visible' : ''}`} aria-label="Back to top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUpRight size={19} /></button>;
}

function SectionHeading({ eyebrow, title, body, light = false, center = false }: { eyebrow: string; title: string; body?: string; light?: boolean; center?: boolean }) {
  return <div className={`section-heading ${light ? 'section-heading--light' : ''} ${center ? 'section-heading--center' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{body && <p>{body}</p>}</div>;
}

function Button({ href, children, variant = 'red', external = false }: { href: string; children: ReactNode; variant?: 'red' | 'dark' | 'outline' | 'light'; external?: boolean }) {
  const className = `button button--${variant}`;
  if (external) return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={17} /></a>;
  return <SiteLink className={className} href={href}>{children}<ArrowUpRight size={17} /></SiteLink>;
}

function PageHero({ eyebrow, title, body, image, children }: { eyebrow: string; title: string; body: string; image: string; children?: ReactNode }) {
  return <section className="page-hero"><div className="page-hero__image" style={{ backgroundImage: `url(${image})` }} /><div className="page-hero__overlay" /><div className="container page-hero__content"><span className="eyebrow eyebrow--light">{eyebrow}</span><h1>{title}</h1><p>{body}</p>{children}</div><div className="page-hero__corner" /></section>;
}

function QuoteBanner() {
  return <section className="quote-banner"><div className="container quote-banner__inner"><div><span className="eyebrow eyebrow--light">Clear the way</span><h2>Ready to reclaim your space?</h2><p>Tell us what needs to go and let's talk through your cleanup.</p></div><div className="quote-banner__actions"><Button href="/contact" variant="light">Get a free quote</Button><a href="tel:+12542661053" className="text-link text-link--light"><Phone size={16} /> (254) 266-1053</a></div></div></section>;
}

function ServicesPreview() {
  return <><section className="section section--cream"><div className="container"><SectionHeading eyebrow="What we remove" title="Removal services that make life easier." body="From one oversized couch to a full property cleanout, Rose Removal helps you take back your space." /><div className="services-grid">{serviceItems.slice(0, 3).map((item, index) => { const Icon = item.icon; return <article className="service-card" key={item.slug}><div className="service-card__image"><img src={item.image} alt={item.title} loading="lazy" /><span className="service-card__number">0{index + 1}</span></div><div className="service-card__content"><div className="service-card__icon"><Icon size={20} /></div><h3>{item.title}</h3><p>{item.text}</p><SiteLink href="/services" className="text-link">Learn more <ArrowRight size={16} /></SiteLink></div></article>; })}</div></div></section><section className="service-directory"><div className="container"><div className="service-directory__heading"><span>Our services</span><h2>services</h2><p>From one oversized couch to a full property cleanout, Rose Removal helps you take back your space.</p></div><div className="service-directory__list">{serviceItems.map((item, index) => <article className="service-directory__row" key={item.slug}><span className="service-directory__number">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><SiteLink href={item.slug === 'free-quotes' ? '/contact' : '/services'} className="service-directory__link">Learn more <ArrowUpRight size={14} /></SiteLink></article>)}</div><div className="section-action"><Button href="/services" variant="dark">Explore all services</Button></div></div></section></>;
}

function BeforeAfter() {
  const [value, setValue] = useState(52);
  return <section className="section before-after-section"><div className="container"><div className="before-after-grid"><div><SectionHeading eyebrow="See the difference" title="From cluttered to clean." body="A clear space changes how a property feels. Use the slider to explore the transformation." /><div className="before-after-note"><CircleCheck size={18} /><span>Stock photography shown for inspiration. Every Rose Removal project is unique.</span></div></div><div className="comparison"><div className="comparison__image comparison__image--base"><img src={images.home} alt="Clean residential property after cleanup inspiration" loading="lazy" /><span className="comparison__label comparison__label--right">Clear</span></div><div className="comparison__image comparison__image--overlay" style={{ width: `${value}%` }}><img src={images.garage} alt="Cluttered garage before cleanup inspiration" loading="lazy" /><span className="comparison__label">Before</span></div><div className="comparison__handle" style={{ left: `${value}%` }}><ChevronLeft size={14} /><ChevronRight size={14} /></div><input aria-label="Compare before and after images" className="comparison__range" type="range" min="10" max="90" value={value} onChange={(event) => setValue(Number(event.target.value))} /></div></div></div></section>;
}

function WhyRose() {
  const points = [['01', 'Convenient removal', 'Make unwanted junk and bulky items easier to get rid of.'], ['02', 'Multiple cleanup services', 'Furniture, debris, yard waste, and property cleanouts in one place.'], ['03', 'Local service', 'Proudly serving Whitney, Blum, Rio Vista, and surrounding communities.'], ['04', 'Free quotes', 'Start with a simple conversation about what your project needs.']];
  return <section className="section why-section"><div className="container why-grid"><div className="why-image"><img src={images.loading} alt="Worker loading items for removal" loading="lazy" /><span className="image-stamp"><ShieldCheck size={18} /> Local & dependable</span></div><div className="why-copy"><SectionHeading eyebrow="Why Rose Removal" title="Make room for what matters." body="Less clutter means more room for the people, projects, and moments that matter to you." /><div className="why-points">{points.map(([number, title, text]) => <div className="why-point" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div><Button href="/about" variant="dark">Meet Rose Removal</Button></div></div></section>;
}

function Steps() {
  const steps = [['01', 'Tell us what needs to go', 'Contact Rose Removal and describe the junk, furniture, debris, or cleanup project.'], ['02', 'Get your free quote', 'Share the details so the removal requirements can be discussed clearly.'], ['03', 'Reclaim your space', 'Arrange the service and enjoy a cleaner, less cluttered property.']];
  return <section className="section section--dark steps-section"><div className="container"><SectionHeading eyebrow="The simple process" title="Three steps to a clearer space." body="A straightforward experience from first call to fresh start." light center /><div className="steps-grid">{steps.map(([number, title, text], index) => <div className="step" key={number}><div className="step__top"><span>{number}</span>{index < steps.length - 1 && <MoveRight className="step__arrow" size={24} />}</div><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>;
}

function AreaSection() {
  return <section className="section area-section"><div className="container area-grid"><div className="area-map"><div className="map-glow map-glow--one" /><div className="map-glow map-glow--two" /><div className="map-grid-lines" /><div className="map-pin map-pin--whitney"><span>Whitney</span><MapPin size={25} /></div><div className="map-pin map-pin--blum"><span>Blum</span><MapPin size={25} /></div><div className="map-pin map-pin--rio"><span>Rio Vista</span><MapPin size={25} /></div><div className="map-route map-route--one" /><div className="map-route map-route--two" /><div className="map-label">CENTRAL TEXAS</div></div><div className="area-copy"><SectionHeading eyebrow="Local service" title="Your local removal service in Central Texas." body="Rose Removal serves Whitney, Blum, Rio Vista, and surrounding communities. Contact us to discuss service availability in your area." /><div className="area-list"><span><Check size={16} /> Whitney, TX</span><span><Check size={16} /> Blum, TX</span><span><Check size={16} /> Rio Vista, TX</span></div><Button href="/contact">Request your free quote</Button></div></div></section>;
}

function Reviews() {
  return <section className="section reviews-section"><div className="container"><div className="reviews-header"><SectionHeading eyebrow="Customer voices" title="What customers say about Rose Removal." body="Real experiences belong here. We are collecting verified customer feedback and will share it as it becomes available." /><div className="review-badge"><Star size={18} fill="currentColor" /><span>Verified reviews<br /><strong>Coming soon</strong></span></div></div><div className="review-empty"><div className="review-empty__mark">“</div><p>Your experience could be the next story we share.</p><a className="text-link" href="tel:+12542661053">Share your experience <ArrowRight size={16} /></a></div></div></section>;
}

function FAQ({ items = faqs }: { items?: { question: string; answer: string }[] }) {
  const [active, setActive] = useState<number | null>(null);
  return <section className="faq-section"><div className="faq-list">{items.map((item, index) => <div className={`faq-item ${active === index ? 'faq-item--open' : ''}`} key={item.question}><button type="button" onClick={() => setActive(active === index ? null : index)} aria-expanded={active === index}><span>{item.question}</span><ChevronDown size={19} /></button><div className="faq-answer"><p>{item.answer}</p></div></div>)}</div></section>;
}

function HomePage() {
  return <main><section className="home-hero"><div className="home-hero__image" style={{ backgroundImage: `url(${images.hero})` }} /><div className="home-hero__shade" /><div className="home-hero__pattern" /><div className="container home-hero__content"><div className="home-hero__copy"><div className="hero-kicker"><span className="status-dot" /> Serving Central Texas <span className="hero-kicker__line" /></div><h1>Your clutter gone.<br /><em>Your space back.</em></h1><p>Professional junk removal and property cleanouts for Whitney, Blum, Rio Vista, and the communities around them.</p><div className="hero-actions"><Button href="/contact">Get a free quote</Button><a className="hero-call" href="tel:+12542661053"><span className="hero-call__icon"><Phone size={17} /></span><span><small>Call Rose Removal</small><strong>(254) 266-1053</strong></span></a></div></div><div className="hero-orbit"><div className="orbit-ring orbit-ring--outer" /><div className="orbit-ring orbit-ring--inner" /><div className="orbit-center"><Truck size={31} /><span>ROSE<br /><b>REMOVAL</b></span></div><span className="orbit-tag orbit-tag--top">QUALITY</span><span className="orbit-tag orbit-tag--bottom">DONE RIGHT</span></div></div><div className="container hero-foot"><span>Junk removal · Furniture · Debris · Cleanouts</span><span className="hero-scroll">Scroll to explore <ArrowRight size={15} /></span></div></section><div className="trust-strip"><div className="container trust-strip__inner"><span><ShieldCheck size={18} /> Local & dependable</span><span><BadgeCheck size={18} /> Free quotes</span><span><Recycle size={18} /> Clear spaces, fresh starts</span><span><MapPin size={18} /> Whitney · Blum · Rio Vista</span></div></div><ServicesPreview /><BeforeAfter /><WhyRose /><Steps /><AreaSection /><Reviews /><section className="section faq-home"><div className="container faq-home__grid"><SectionHeading eyebrow="Questions, answered" title="Good to know before you call." body="A few quick answers about working with Rose Removal." /><FAQ /></div></section><QuoteBanner /></main>;
}

function AboutPage() {
  const specialties = [['General junk removal', 'Clear household clutter and miscellaneous items from the spaces you use every day.', images.loading, Trash2], ['Furniture & bulky items', 'Make room by removing couches, mattresses, tables, and other oversized pieces.', images.furniture, Truck], ['Property & garage cleanouts', 'Bring structure back to garages, storage spaces, homes, and properties.', images.garage, PackageOpen], ['Yard & debris removal', 'Refresh outdoor spaces by clearing branches, brush, leaves, and general debris.', images.yard, Leaf]] as const;
  return <main><PageHero eyebrow="About Rose Removal" title="Helping you take back your space." body="Rose Removal provides junk removal and property cleanup services throughout Whitney, Blum, Rio Vista, and surrounding Texas communities." image={images.home}><Button href="/services">Explore our services</Button></PageHero><section className="section story-section"><div className="container story-grid"><div className="story-image"><img src={images.house} alt="Clean modern home exterior" loading="lazy" /><div className="story-card"><Sparkles size={18} /><strong>Simple service.<br />Clear spaces.</strong></div></div><div className="story-copy"><SectionHeading eyebrow="Our story" title="Your local solution for junk removal & cleanouts." body="Unwanted junk, old furniture, accumulated debris, and yard waste can quickly take over valuable space." /><p>Rose Removal offers a range of removal and cleanup services designed to help customers clear unwanted items and restore order to their properties.</p><p>From furniture removal and general junk hauling to property cleanouts and yard waste removal, get in touch to discuss your specific cleanup needs.</p><p>Serving Whitney, Blum, Rio Vista, and surrounding areas in Texas, Rose Removal focuses on making the removal process easier and more convenient.</p><div className="story-sign"><span className="signature">Rose</span><span>Rose Removal<br /><small>Quality junk removal · done right</small></span></div></div></div></section><section className="section section--cream specialties-section"><div className="container"><SectionHeading eyebrow="What we specialize in" title="A cleaner property starts with a clear plan." /><div className="specialties-grid">{specialties.map(([title, text, image, Icon]) => <article className="specialty-card" key={title}><img src={image} alt={title} loading="lazy" /><div className="specialty-card__shade" /><div className="specialty-card__content"><Icon size={21} /><h3>{title}</h3><p>{text}</p><SiteLink href="/services" className="text-link text-link--light">View service <ArrowRight size={16} /></SiteLink></div></article>)}</div></div></section><section className="section approach-section"><div className="container approach-grid"><div><SectionHeading eyebrow="Our approach" title="Simple service. Clear spaces." body="We keep the process human, direct, and easy to understand." /><Button href="/contact" variant="dark">Talk about your project</Button></div><div className="approach-list"><div><span>01</span><div><h3>Understand your project</h3><p>Learn what needs to be removed and the type of cleanup required.</p></div></div><div><span>02</span><div><h3>Discuss your quote</h3><p>Review the removal requirements and discuss a free quote.</p></div></div><div><span>03</span><div><h3>Arrange your removal</h3><p>Coordinate the service and work toward a cleaner property.</p></div></div></div></div></section><AreaSection /><section className="section faq-home"><div className="container faq-home__grid"><SectionHeading eyebrow="Need to know" title="A few answers about our service." /><FAQ items={faqs.slice(0, 3)} /></div></section><QuoteBanner /></main>;
}

function ServicesPage() {
  return <main><PageHero eyebrow="Our services" title="Complete junk removal & property cleanup." body="From bulky furniture and unwanted junk to yard debris and full property cleanouts, discover a clearer way forward." image={images.hero}><Button href="/contact">Request a free quote</Button></PageHero><section className="section detailed-services"><div className="container">{serviceItems.slice(0, 5).map((item, index) => { const Icon = item.icon; return <article className={`detailed-service ${index % 2 === 1 ? 'detailed-service--reverse' : ''}`} key={item.slug}><div className="detailed-service__image"><img src={item.image} alt={item.title} loading="lazy" /><span>0{index + 1}</span></div><div className="detailed-service__copy"><div className="service-card__icon"><Icon size={21} /></div><span className="eyebrow">Rose Removal service</span><h2>{item.title}</h2><p>{item.text} Whether you're clearing a single room, preparing a property, or tackling accumulated outdoor debris, we help make the removal process easier.</p><ul><li><Check size={16} /> Clear communication from the start</li><li><Check size={16} /> Service tailored to your project</li><li><Check size={16} /> Serving local Central Texas communities</li></ul><Button href="/contact" variant="dark">Request {item.title.toLowerCase()}</Button></div></article>; })}<article className="free-quote-card"><div><span className="eyebrow eyebrow--light">Have a project in mind?</span><h2>Every cleanup is different.<br />Let's talk through yours.</h2><p>Share a few details about your items, property, and timing so we can start the conversation.</p></div><Button href="/contact" variant="light">Get your free quote</Button></article></div></section><section className="section faq-home faq-services"><div className="container faq-home__grid"><SectionHeading eyebrow="Service questions" title="Not sure where to start?" body="We can help you figure out the right next step." /><FAQ /></div></section></main>;
}

function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<typeof galleryItems[number] | null>(null);
  const categories = ['All', 'Junk Removal', 'Furniture Removal', 'Debris Removal', 'Property Cleanouts', 'Yard Waste'];
  const filtered = useMemo(() => filter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === filter), [filter]);
  return <main><PageHero eyebrow="Our work" title="Clear spaces. Fresh starts." body="Explore removal, hauling, and cleanup inspiration for your next project." image={images.garage}><Button href="/contact">Start your project</Button></PageHero><section className="section gallery-section"><div className="container"><div className="gallery-heading"><SectionHeading eyebrow="Inspiration gallery" title="See what's possible." body="These are professional stock photographs used for inspiration, not completed Rose Removal projects." /><div className="gallery-filters" role="tablist" aria-label="Gallery categories">{categories.map((category) => <button className={filter === category ? 'active' : ''} type="button" role="tab" aria-selected={filter === category} onClick={() => setFilter(category)} key={category}>{category}</button>)}</div></div><div className="gallery-grid">{filtered.map((item, index) => <button className={`gallery-item gallery-item--${index % 4}`} type="button" key={item.title} onClick={() => setSelected(item)}><img src={item.image} alt={item.title} loading="lazy" /><span className="gallery-item__veil" /><span className="gallery-item__text"><small>{item.category}</small><strong>{item.title}</strong><span>{item.caption} <ArrowUpRight size={15} /></span></span></button>)}</div></div></section><section className="section gallery-note"><div className="container gallery-note__inner"><div className="gallery-note__icon"><CameraIcon /></div><div><span className="eyebrow">Your project could be next</span><h2>Want to reclaim your space?</h2><p>Let Rose Removal help you tackle your next cleanup project.</p></div><Button href="/contact">Get a free quote</Button></div></section>{selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}><button type="button" className="lightbox__close" aria-label="Close image" onClick={() => setSelected(null)}><X size={23} /></button><img src={selected.image} alt={selected.title} onClick={(event) => event.stopPropagation()} /><div className="lightbox__caption"><span>{selected.category}</span><strong>{selected.title}</strong></div></div>}</main>;
}

function CameraIcon() { return <div className="camera-icon"><span /></div>; }

function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { setError('Please complete the required fields before continuing.'); form.reportValidity(); return; }
    setError('');
    setSubmitted(true);
  };
  if (submitted) return <div className="form-notice"><CircleCheck size={28} /><h3>Your details are ready to review.</h3><p>Online delivery is not connected yet, so no request was sent. Please call <a href="tel:+12542661053">(254) 266-1053</a> to discuss your project directly.</p><button type="button" className="text-link" onClick={() => setSubmitted(false)}>Edit my details <ArrowRight size={16} /></button></div>;
  return <form className="quote-form" onSubmit={handleSubmit}><div className="form-intro"><span className="eyebrow">Free quote request</span><h2>Tell us what needs to go.</h2><p>Share a few details and we will help you figure out the next step.</p></div><div className="form-section"><span className="form-section__title">Your contact details</span><div className="form-row"><label>Full name<input name="name" placeholder="Your name" required /></label><label>Phone number<input name="phone" type="tel" placeholder="(254) 000-0000" required /></label></div><div className="form-row"><label>Email address<input name="email" type="email" placeholder="you@email.com" /></label><label>City<input name="city" placeholder="Whitney, Blum, or Rio Vista" required /></label></div></div><div className="form-section"><span className="form-section__title">Project details</span><div className="form-row"><label>Service needed<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Junk Removal</option><option>Furniture Removal</option><option>Debris Removal</option><option>Property Cleanouts</option><option>Yard Waste Removal</option><option>Multiple Services</option><option>Not Sure</option></select></label><label>Property type<select name="property" defaultValue=""><option value="" disabled>Select property type</option><option>House</option><option>Apartment</option><option>Commercial property</option><option>Land / outdoor property</option><option>Garage / storage</option><option>Other</option></select></label></div><div className="form-row"><label>Approximate amount<select name="amount" defaultValue=""><option value="" disabled>How much needs to go?</option><option>Small</option><option>Medium</option><option>Large</option><option>Not sure</option></select></label><label>Preferred date<input name="date" type="date" /></label></div><label>Project description<textarea name="description" placeholder="What would you like removed? Where is it located?" rows={5} required /></label></div><div className="form-section form-section--last"><label className="upload-label"><input type="file" accept="image/*" multiple /><span><PackageOpen size={19} /><strong>Add project photos</strong><small>Optional · JPG, PNG, or WEBP</small></span></label><p className="form-disclaimer">By submitting, you are preparing a quote request for review. No information is sent until a delivery method is connected.</p>{error && <p className="form-error">{error}</p>}<button className="button button--red form-submit" type="submit">Review my quote request <Send size={17} /></button></div></form>;
}

function ContactPage() {
  return <main><PageHero eyebrow="Contact Rose Removal" title="Let's clear some space." body="Have unwanted furniture, junk, debris, or yard waste that needs to go? Contact Rose Removal to discuss your project." image={images.furniture}><a href="tel:+12542661053" className="button button--light"><Phone size={17} /> Call (254) 266-1053</a></PageHero><section className="section contact-section"><div className="container contact-grid"><div className="contact-info"><SectionHeading eyebrow="Start a conversation" title="A clearer space is one call away." body="Reach out by phone, Facebook, or use the form to organize your project details." /><div className="contact-cards"><a href="tel:+12542661053" className="contact-card"><span className="contact-card__icon"><Phone size={19} /></span><span><small>Phone</small><strong>(254) 266-1053</strong></span><ArrowUpRight size={17} /></a><div className="contact-card"><span className="contact-card__icon"><MapPin size={19} /></span><span><small>Service area</small><strong>Whitney · Blum · Rio Vista, TX</strong></span></div><a href="https://www.facebook.com/share/p/14zNVjpJ2MG/" target="_blank" rel="noopener noreferrer" className="contact-card"><span className="contact-card__icon"><Facebook size={19} /></span><span><small>Facebook</small><strong>Follow Rose Removal</strong></span><ExternalLink size={17} /></a></div><div className="contact-hours"><Clock3 size={19} /><span><strong>Ready when you are.</strong><br />Call to discuss service availability in your area.</span></div></div><QuoteForm /></div></section><section className="map-section"><div className="container map-section__inner"><div className="map-section__copy"><span className="eyebrow eyebrow--light">Where we work</span><h2>Serving Whitney, Blum & Rio Vista.</h2><p>Rose Removal serves customers across these Central Texas communities and surrounding areas. Contact us to confirm service availability at your property.</p><a className="text-link text-link--light" href="https://www.google.com/maps/search/?api=1&query=Whitney%2C%20TX" target="_blank" rel="noopener noreferrer">Open service area in Maps <ExternalLink size={16} /></a></div><div className="map-frame"><iframe title="Map of Whitney, Blum, and Rio Vista, Texas" loading="lazy" src="https://www.google.com/maps?q=Whitney%2C%20TX&output=embed" /></div></div></section><section className="section faq-home"><div className="container faq-home__grid"><SectionHeading eyebrow="Before you reach out" title="Frequently asked questions." /><FAQ items={faqs.slice(0, 3)} /></div></section><QuoteBanner /></main>;
}

function PrivacyPage() {
  return <main><PageHero eyebrow="Your privacy" title="Privacy policy." body="A clear, plain-language overview of how this website handles information." image={images.home} /><section className="section legal-section"><div className="container legal-copy"><span className="eyebrow">Last updated December 2026</span><h2>Information you choose to share</h2><p>Rose Removal respects your privacy. This website may collect information you choose to provide when you call, email, visit our Facebook page, or complete the quote form.</p><h2>How information is used</h2><p>Information is used to respond to your inquiry, understand your removal project, and communicate about requested services. We do not sell your personal information.</p><h2>Photos and attachments</h2><p>Any project photos you choose to attach are optional. This form currently does not transmit or store attachments online.</p><h2>Questions</h2><p>For questions about this policy, contact Rose Removal at <a href="tel:+12542661053">(254) 266-1053</a>.</p><Button href="/contact" variant="dark">Contact Rose Removal</Button></div></section></main>;
}

function App() {
  const [path, setPath] = useState(() => window.location.pathname.replace(/\/$/, '') || '/');
  const [loading, setLoading] = useState(true);
  const navigate = (href: string) => {
    const nextPath = href.replace(/\/$/, '') || '/';
    if (nextPath === path) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    window.history.pushState({}, '', nextPath);
    setPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  useEffect(() => { const handlePopState = () => { setPath(window.location.pathname.replace(/\/$/, '') || '/'); window.scrollTo(0, 0); }; window.addEventListener('popstate', handlePopState); return () => window.removeEventListener('popstate', handlePopState); }, []);
  useEffect(() => { const timer = window.setTimeout(() => setLoading(false), 1100); return () => window.clearTimeout(timer); }, []);
  useEffect(() => { const titles: Record<string, string> = { '/': 'Rose Removal | Quality Junk Removal. Done Right.', '/about': 'About Rose Removal | Local Junk Removal & Cleanouts', '/services': 'Services | Rose Removal', '/gallery': 'Our Work | Rose Removal', '/contact': 'Contact Rose Removal | Get a Free Quote', '/privacy': 'Privacy Policy | Rose Removal' }; document.title = titles[path] ?? titles['/']; }, [path]);

  let page: ReactNode;
  if (path === '/about') page = <AboutPage />;
  else if (path === '/services') page = <ServicesPage />;
  else if (path === '/gallery') page = <GalleryPage />;
  else if (path === '/contact') page = <ContactPage />;
  else if (path === '/privacy') page = <PrivacyPage />;
  else page = <HomePage />;

  return <NavigationContext.Provider value={{ navigate }}><div className="app-shell"><div className={`page-transition ${loading ? 'page-transition--loading' : ''}`} /><Header /><div className="route-view" key={path}>{page}</div><Footer /><BackToTop />{loading && <Loader />}</div></NavigationContext.Provider>;
}

export default App;
