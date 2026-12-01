import React, { useState } from 'react';
import { ArrowRight, BookOpen, Calendar, Clock, Coffee, MapPin, Menu, Music, Sparkles, Sun, Users, X, ChevronDown } from 'lucide-react';
import { ADDRESS, CULTURAL_EVENTS, EMAIL, FACEBOOK, FAQS, HERO_IMAGE, HOURS, INSTAGRAM, MAPS_URL, MENU_ITEMS, PHONE_DISPLAY, WHATSAPP_NUMBER } from './data/cafe';

export default function App() {
  const [openMenu, setOpenMenu] = useState(false);
  const [filter, setFilter] = useState('all');
  const [openFaq, setOpenFaq] = useState(0);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState('11:00');
  const [guests, setGuests] = useState('2 personnes');

  const items = filter === 'all' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.category === filter);

  const handleReserve = (e) => {
    e.preventDefault();
    const msg = `Bonjour Café Vivant'e ! Je souhaite réserver une table en terrasse :\n• Date : ${date}\n• Heure : ${time}\n• Personnes : ${guests}\nMerci !`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <header className="site-header">
        <div className="nav-shell">
          <a className="brand" href="#top">
            <span className="brand-mark">V</span>
            <span>Café Vivant'e</span>
          </a>
          <nav className="desktop-nav">
            <a href="#menu">La Carte</a>
            <a href="#culture">Vie Culturelle</a>
            <a href="#infos">Terrasse & Horaires</a>
            <a href="#contact">Localisation</a>
          </nav>
          <a className="nav-cta" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Bonjour Café Vivant'e, je souhaite réserver une table à Tabant.")}`} target="_blank" rel="noopener noreferrer">
            Réserver une table
          </a>
          <button className="menu-button" type="button" onClick={() => setOpenMenu(v => !v)} aria-label="Menu">
            {openMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {openMenu && (
          <nav className="mobile-nav">
            <a href="#menu" onClick={() => setOpenMenu(false)}>La Carte</a>
            <a href="#infos" onClick={() => setOpenMenu(false)}>Horaires & Terrasse</a>
            <a href="#faq" onClick={() => setOpenMenu(false)}>Infos pratiques</a>
            <a href="#contact" onClick={() => setOpenMenu(false)}>Localisation</a>
            <a className="mobile-nav-cta" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp Direct</a>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="hero">
          <img className="hero-image" src={HERO_IMAGE} alt="Café Vivant'e Tabant" />
          <div className="hero-scrim" />
          <div className="hero-content page-shell">
            <p className="eyebrow">Café Culturel · Tabant · Aït Bougmez</p>
            <h1>Un café culturel,<br />au cœur de l'Atlas.</h1>
            <p className="hero-copy">
              Livres, musique acoustique, ateliers et cuisine locale sur terrasse ensoleillée. Un lieu d'échanges ouvert du lundi au vendredi (09:30 – 18:00).
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#menu">Voir la carte <ArrowRight size={17} /></a>
              <a className="wa-pill-button" href={MAPS_URL} target="_blank" rel="noopener noreferrer">Itinéraire Tabant</a>
            </div>
          </div>
        </section>

        <section className="booking-wrap page-shell" id="book">
          <form className="booking-form" onSubmit={handleReserve}>
            <div className="field">
              <label htmlFor="date">Date</label>
              <div className="input-shell"><Calendar size={18} /><input id="date" type="date" value={date} onChange={e => setDate(e.target.value)} /></div>
            </div>
            <div className="field">
              <label htmlFor="time">Heure d'arrivée</label>
              <div className="input-shell"><Clock size={18} /><input id="time" type="time" value={time} onChange={e => setTime(e.target.value)} /></div>
            </div>
            <div className="field">
              <label htmlFor="guests">Personnes</label>
              <div className="input-shell">
                <Users size={18} />
                <select id="guests" value={guests} onChange={e => setGuests(e.target.value)}>
                  <option>1 personne</option>
                  <option>2 personnes</option>
                  <option>3 – 4 personnes</option>
                  <option>Groupe randonneurs (5+)</option>
                </select>
              </div>
            </div>
            <button className="search-button" type="submit">Réserver sur WhatsApp <ArrowRight size={17} /></button>
          </form>
        </section>
      </main>

      <section id="menu" className="menu-section page-shell">
        <div className="section-intro">
          <h2>La Carte du Moment.</h2>
          <p>Des produits locaux, préparés chaque matin à Tabant pour vos pauses café, brunchs et retours de randonnée.</p>
        </div>

        <div className="filter-row">
          {[{ id: 'all', label: 'Tout' }, { id: 'boissons', label: 'Boissons' }, { id: 'douceurs', label: 'Pâtisseries' }, { id: 'plats', label: 'Déjeuner' }].map(f => (
            <button key={f.id} type="button" className={filter === f.id ? 'filter active' : 'filter'} onClick={() => setFilter(f.id)}>{f.label}</button>
          ))}
        </div>

        <div className="menu-grid">
          {items.map(item => (
            <article key={item.id} className="menu-card">
              <div className="menu-media"><img src={item.image} alt={item.name} loading="lazy" /></div>
              <div className="menu-details">
                <div>
                  <p className="menu-type">{item.categoryLabel}</p>
                  <h3>{item.name}</h3>
                </div>
                <div className="menu-price"><strong>{item.price} DH</strong></div>
              </div>
              <p className="menu-desc">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="culture" className="culture-section page-shell">
        <div className="culture-banner" aria-hidden="true" />
        <div className="section-intro">
          <h2>Un espace culturel vivant.</h2>
          <p>Au-delà du café, Café Vivant'e réunit voyageurs, artistes et habitants de la vallée autour de la lecture, de la musique et du partage.</p>
        </div>

        <div className="culture-grid">
          {CULTURAL_EVENTS.map((ev, idx) => {
            const icons = [BookOpen, Music, Sparkles];
            const Icon = icons[idx] || Sparkles;
            return (
              <article key={ev.id} className="culture-card">
                <div>
                  <span className="culture-tag">{ev.tag}</span>
                  <div className="tile-icon" style={{ marginBottom: '16px', background: 'var(--terracotta-soft)', color: 'var(--terracotta)' }}>
                    <Icon size={22} />
                  </div>
                  <h3>{ev.title}</h3>
                  <p>{ev.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="infos" className="experience-section">
        <div className="page-shell">
          <div className="experience-heading">
            <h2>Bien plus qu'un café.</h2>
            <p>Un lieu de rencontre chaleureux au sein du Campus Vivante à Aït Bougmez.</p>
          </div>
          <div className="experience-grid">
            <div className="experience-tile">
              <div className="tile-icon"><Sun size={24} /></div>
              <h3>Terrasse en plein air</h3>
              <p>Profitez du soleil de la vallée et d'une vue dégagée sur les sommets autour de Tabant.</p>
            </div>
            <div className="experience-tile experience-dark">
              <Clock size={28} />
              <h3>Horaires d'ouverture</h3>
              <p>{HOURS}. Pause idéale avant ou après vos balades dans la Vallée Heureuse.</p>
            </div>
            <div className="experience-tile experience-accent">
              <Coffee size={28} />
              <h3>Accueil Groupes & Randonneurs</h3>
              <p>Réservez facilement votre table par WhatsApp pour éviter toute attente à votre arrivée.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="faq-section page-shell" style={{ maxWidth: '820px' }}>
        <div className="faq-heading" style={{ textAlign: 'center', margin: '0 auto' }}>
          <h2>Questions pratiques.</h2>
          <p style={{ margin: '10px auto 0' }}>Horaires, terrasse et localisation à Tabant.</p>
        </div>
        <div className="faq-list">
          {FAQS.map((faq, i) => (
            <div key={i} className="faq-item">
              <button type="button" className="faq-button" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                {faq.q}
                <ChevronDown size={18} style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'transform 220ms ease' }} />
              </button>
              {openFaq === i && <div className="faq-answer">{faq.a}</div>}
            </div>
          ))}
        </div>
      </section>

      <footer id="contact">
        <div className="page-shell">
          <div className="footer-grid">
            <div>
              <a className="brand" href="#top"><span className="brand-mark">V</span><span>Café Vivant'e</span></a>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', maxWidth: '300px', lineHeight: 1.6, margin: '12px 0 0' }}>
                Café & lieu de vie à Tabant, Vallée des Aït Bougmez. {HOURS}.
              </p>
            </div>
            <div className="footer-col">
              <h4>Contact & Adresse</h4>
              <div className="footer-links-col">
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer"><MapPin size={15} /> {ADDRESS}</a>
                <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}>{PHONE_DISPLAY}</a>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
            </div>
            <div className="footer-col">
              <h4>Réseaux</h4>
              <div className="footer-links-col">
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp Direct</a>
                <a href="https://www.instagram.com/cafevivante" target="_blank" rel="noopener noreferrer">Instagram {INSTAGRAM}</a>
                <a href="https://www.facebook.com/campusvivante" target="_blank" rel="noopener noreferrer">Facebook {FACEBOOK}</a>
              </div>
            </div>
          </div>
          <div className="copyright">
            <span>© {new Date().getFullYear()} Café Vivant'e · Tabant, Aït Bougmez</span>
            <span>Campus Vivante</span>
          </div>
        </div>
      </footer>

      <a className="sticky-wa" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Bonjour Café Vivant'e !")}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>
    </>
  );
}
