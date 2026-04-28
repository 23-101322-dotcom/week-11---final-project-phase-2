import React, { useState, useEffect, useRef, useCallback } from 'react';
import Header from '../components/header';
import './home.css';
import massageImg    from '../assets/massage.png';
import stuffImg      from '../assets/stuff.png';
import yogagirlImg   from '../assets/yogagirl.png';
import img1Img       from '../assets/img1.png';
import img2Img       from '../assets/img2.png';
import facegoldImg   from '../assets/facegold.png';
import stressbusterImg from '../assets/stressbuster.png';
import oilImg        from '../assets/oil.png';
import oil2Img       from '../assets/oil2.png';
import beachImg      from '../assets/beach.png';
import handsImg      from '../assets/hands.png';
import getreadyImg   from '../assets/getready.png';
import back2Img      from '../assets/back2.png';
import serumImg      from '../assets/serum.png';
import metalImg      from '../assets/metal.png';
import workoutImg    from '../assets/workout.png';
import backImg       from '../assets/back.png';
import gymImg        from '../assets/gym.png';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('revealVisible');
      }),
      { threshold: 0.12 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });
}

function Preloader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => setProgress(p => {
      if (p >= 100) { clearInterval(iv); return 100; }
      return p + 4;
    }), 40);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setTimeout(() => { setLeaving(true); setTimeout(onDone, 750); }, 250);
    }
  }, [progress, onDone]);

  return (
    <div className={`preloader${leaving ? ' preloaderLeaving' : ''}`}>
      <div className="preloaderLogo">
        <span>G</span>
      </div>
      <p className="preloaderName">GOLD HEAVEN</p>
      <p className="preloaderSub">SPA &amp; WELLNESS</p>
      <div className="preloaderBarWrap">
        <div className="preloaderBar" style={{ width: `${progress}%` }} />
      </div>
      <p className="preloaderPct">{progress}%</p>
    </div>
  );
}

function EntrySplash({ onEnter }) {
  const [vis, setVis] = useState(false);
  useEffect(() => { setTimeout(() => setVis(true), 80); }, []);

  const handle = (music) => {
    setVis(false);
    setTimeout(() => onEnter(music), 550);
  };

  return (
    <div className={`splash${vis ? '' : ' splashHidden'}`}>
      <div className="splashBg" style={{ backgroundImage: `url(${metalImg})` }} />
      <div className="splashOverlay" />
      <div className="splashContent">
        <p className="splashText">
          Welcome!! explore our site with calming spa music for a truly immersive experience for swimming pools, wellness spas lovers and landscaping blending carved stone rhythm courtyards, fountains, and warm hospitality into one premium experience.
        </p>
        <div className="splashBtns">
          <button className="splashBtn" onClick={() => handle(true)}>Enter with music</button>
          <button className="splashBtn" onClick={() => handle(false)}>Enter with silence</button>
        </div>
      </div>
    </div>
  );
}

function ExhibitionPopup({ onClose }) {
  return (
    <div className="popupBackdrop" onClick={onClose}>
      <div className="popup" onClick={e => e.stopPropagation()}>
        <div className="popupImg" style={{ backgroundImage: `url(${workoutImg})` }} />
        <button className="popupClose" onClick={onClose}>✕</button>
        <div className="popupBody">
          <span className="popupTag">Upcoming Event</span>
          <h2 className="popupTitle">Gold Heaven Grand Exhibition</h2>
          <p className="popupDate">June 14-16, 2025 • Dahab Beach, Egypt</p>
          <p className="popupDesc">
            Join us for three days of luxury spa experiences, pool showcases,
            wellness rituals, and exclusive member offers. Spaces are limited.
          </p>
          <button className="popupCta" onClick={onClose}>Reserve Your Spot</button>
        </div>
      </div>
    </div>
  );
}

function Marquee() {
  const items = ['Feel Like Gold', 'Feel Like Gold', 'Feel Like Gold',
                 'Feel Like Gold', 'Feel Like Gold', 'Feel Like Gold'];
  return (
    <div className="marqueeStrip">
      <div className="marqueeTrack">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="marqueeItem">
            <span className="marqueeSep">•</span> {t} &nbsp;
          </span>
        ))}
      </div>
    </div>
  );
}

function Footer({ currentPage, onNavigate }) {
  const links = ['Home', 'About Us', 'Treatments', 'Spa Parties', 'Contact', 'FAQS'];
  return (
    <footer className="footer">
      <h2 className="footerBook">Book with us</h2>
      <nav className="footerNav">
        {links.map(l => (
          <a key={l} href="#" className={currentPage === l ? 'active' : ''}
             onClick={e => { e.preventDefault(); onNavigate(l); }}>
            {l}
          </a>
        ))}
      </nav>
      <div className="footerSubscribe">
        <p className="footerSubscribeLabel">Get notified on offers</p>
        <input className="footerInput" placeholder="Full Name" />
        <input className="footerInput" placeholder="Email Address" />
        <button className="footerSubBtn">Subscribe</button>
      </div>
      <div className="footerSocials">
        {['X', 'IG', 'f'].map((s, i) => (
          <div key={i} className="footerSocial">{s}</div>
        ))}
      </div>
      <p className="footerCopy">© 2025 Gold Heaven Spa. All rights reserved.</p>
    </footer>
  );
}

function FAQ() {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: 'How Do I make a booking?', a: 'You can book via our website, call us directly, or visit us in person. We recommend booking in advance to secure your preferred time slot.' },
    { q: 'What happens if I need to cancel my appointment?', a: 'We kindly ask for 24 hours notice for cancellations. Late cancellations may incur a small fee.' },
    { q: 'Do you require a deposit?', a: 'Yes, a 30% deposit is required to confirm your booking. This is applied to your final treatment cost.' },
    { q: 'What time should I arrive at?', a: 'We recommend arriving 15 minutes before your appointment to complete any paperwork and begin relaxing.' },
    { q: 'Can I use my mobile phone at the spa?', a: 'We encourage guests to disconnect and enjoy the serenity. Mobile phones should be on silent in treatment areas.' },
    { q: 'Is there somewhere I can store my valuables?', a: 'Yes, we provide secure lockers for all guests.' },
    { q: 'What happens if I lose something?', a: 'Please contact us immediately and we will do our best to locate and return your belongings.' },
  ];

  return (
    <section className="faqSection">
      <h2 className="faqSectionTitle reveal">The answers to your<br />questions.</h2>
      {faqs.map((f, i) => (
        <div key={i} className="faqItem">
          <div className="faqItemQuestion" onClick={() => setOpen(open === i ? null : i)}>
            {f.q}
            <span className={`faqItemIcon${open === i ? ' faqItemIconOpen' : ''}`}>+</span>
          </div>
          <div className={`faqItemAnswer${open === i ? ' faqItemAnswerOpen' : ''}`}>{f.a}</div>
        </div>
      ))}
    </section>
  );
}

function HomePage({ onNavigate }) {
  useReveal();

  const SLIDES = [massageImg, stuffImg, yogagirlImg];
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), 5000);
    return () => clearInterval(iv);
  }, []);

  const treatments = [
    {
      name: '24k Gold Facial', category: 'Designer Facials', duration: '90 mins',
      desc: 'Our signature anti aging facial is as luxurious as it is effective, hydrating and nourishing while stimulating collagen and elastin production, leaving your skin glowing for days.',
      note: 'Suitable for all skin types',
      img: facegoldImg,
    },
    {
      name: 'Stress Buster', category: 'Poolside Lounge Massage', duration: '60 or 90 mins',
      desc: 'Immerse yourself in deep relaxation as expert hands attend to your upper back, shoulders, head, neck and feet. Feel your stress melt away as warm rose quartz stones ease your muscles.',
      note: '',
      img: stressbusterImg,
    },
  ];

  const spaces = [
    'Reception', 'Relaxing Waiting Area', 'Poolside Lounge',
    'Nail Lounge', 'Massage Suites', 'Couples Massage', 'Poolside Space',
  ];

  const aboutImages = [img1Img, img2Img];

  return (
    <>
      <section className="hero">
        <div className="heroSlides">
          {SLIDES.map((src, i) => (
            <div
              key={i}
              className={`heroSlide${i === slide ? ' heroSlideActive' : ''}`}
              style={{ backgroundImage: `url(${src})` }}
            />
          ))}
        </div>
        <div className="heroOverlay" />
        <div className="heroContent">
          <p className="heroWelcome">Welcome to</p>
          <h1 className="heroTitle">Gold <em>Heaven</em></h1>
          <p className="heroSub">where Serenity awaits you...</p>
        </div>
        <div className="heroDots">
          {SLIDES.map((_, i) => (
            <button key={i} className={`heroDot${i === slide ? ' heroDotActive' : ''}`}
                    onClick={() => setSlide(i)} />
          ))}
        </div>
      </section>

      <section className="aboutStrip">
        <div>
          <p className="aboutStripLabel reveal">About</p>
          <h2 className="aboutStripTitle reveal">
            At Golden Heaven<br />we seek to <em>slow down</em><br />the pace of life
          </h2>
          <p className="aboutStripText reveal">
            Dedicating our spa to self care and gratitude, to relaxation and stillness.
            It started as a dream to create a space where people could come to relax
            and unwind, and it grew into something so much more.....
          </p>
          <a className="aboutStripLink reveal" onClick={() => onNavigate('About Us')}>
            Learn more →
          </a>
        </div>
        <div className="aboutStripImages">
          {aboutImages.map((src, i) => (
            <div
              key={i}
              className={`aboutStripImg${i >= 2 ? ' aboutStripImgTall' : ''}`}
              style={{ backgroundImage: `url(${src})` }}
            />
          ))}
        </div>
      </section>

      <section className="treatmentsSection">
        <p className="treatmentsSectionLabel reveal">Our Treatments</p>
        <h2 className="treatmentsSectionTitle reveal">Favorites</h2>
        <div className="treatmentsFilter">
          {['All Treatments','Facials','Spa Parties','Spa Packages',
            'Poolside Lounge','Couples Retreat','Body Treatments','Nail Care'].map(f => (
            <button key={f} className={`treatmentsFilterBtn${f === 'All Treatments' ? ' treatmentsFilterBtnActive' : ''}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="treatmentsCards">
          {treatments.map((t, i) => (
            <div key={i} className="treatmentCard reveal">
              <div className="treatmentCardImg" style={{ backgroundImage: `url(${t.img})` }}>
                <span className="treatmentCardDuration">{t.duration}</span>
              </div>
              <div className="treatmentCardBody">
                <p className="treatmentCardCategory">{t.category}</p>
                <h3 className="treatmentCardName">{t.name}</h3>
                <p className="treatmentCardDesc">{t.desc}</p>
                {t.note && <p className="treatmentCardNote">{t.note}</p>}
                <button className="treatmentCardBtn">Book Treatment</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="spaParties">
        <div className="spaPartiesBg" style={{ backgroundImage: `url(${oil2Img})` }} />
        <div className="spaPartiesOverlay" />
        <div className="spaPartiesContent">
          <p className="spaPartiesTag reveal">A Gold Heaven Signature</p>
          <h2 className="spaPartiesTitle reveal">The Spa<br />Parties</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 28, maxWidth: 360, fontWeight: 300, lineHeight: 1.7 }} className="reveal">
            When it comes to spa parties, nowhere does it quite like Gold Heaven.
          </p>
          <button className="spaPartiesBtn reveal" onClick={() => onNavigate('Spa Parties')}>
            Learn More
          </button>
        </div>
      </section>

      <section className="testimonial">
        <div className="testimonialQuote reveal">"</div>
        <p className="testimonialText reveal">
          The team at Gold heaven go above and beyond to make your time absolutely unforgettable!
        </p>
        <p className="testimonialAuthor reveal">Love Quotes</p>
      </section>

      <section className="spaces">
        <div>
          <p style={{ fontSize: 12, color: 'var(--gold)', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 16 }} className="reveal">
            As you enter, the enchanting sound of flute music blends with the flow of
            trickling water, welcoming your senses into a space of calmness.
          </p>
          <ul className="spacesList">
            {spaces.map((s, i) => (
              <li key={i} className="spacesItem reveal">
                <span className="spacesNum">0{i + 1}</span>
                <span className="spacesName">{s}</span>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 40 }}>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 14, color: 'var(--text-warm)', lineHeight: 1.8, fontWeight: 300, marginBottom: 24 }} className="reveal">
              Warm oils, music and soft, alluring lighting take you to a place of quiet calm,
              allowing you to embrace self-care and relaxation.
            </p>
            <button
              className="spaPartiesBtn"
              style={{ background: 'transparent', border: '1px solid var(--dark-brown)', color: 'var(--dark-brown)', backdropFilter: 'none' }}
              onClick={() => onNavigate('Contact')}
            >
              Book with us
            </button>
          </div>
        </div>
        <div className="spacesImg" style={{ backgroundImage: `url(${back2Img})` }} />
      </section>

      <FAQ />
      <Marquee />
      <Footer currentPage="Home" onNavigate={onNavigate} />
    </>
  );
}

function AboutPage({ onNavigate }) {
  useReveal();
  return (
    <>
      <section className="pageHero">
        <div className="pageHeroBg" style={{ backgroundImage: `url(${oilImg})` }} />
        <div className="pageHeroOverlay" />
        <h1 className="pageHeroTitle">About</h1>
      </section>

      <section style={{ padding: '60px clamp(24px,8%,120px) 0', textAlign: 'center' }}>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(18px,3vw,28px)', color: 'var(--text-warm)', fontStyle: 'italic', fontWeight: 300 }} className="reveal">
          Gold Heaven spa is a place to relax, heal<br />your body, and rejuvenate your mind.
        </p>
      </section>

      <section className="storySection">
        <p className="storySectionLabel reveal">Our Story</p>
        <div className="storySectionGrid">
          <p className="storySectionText reveal">
            Gold Heaven began as the first spa in DAHAB beach in 2023 with just one room and three chairs.
            At this point in time, was largely undiscovered, and more of a secret surfers paradise. We quickly
            garnered a reputation for our therapeutic massages and our beautiful manicures and pedicures.
            After 5 successful years, we set our sights in NORTH COAST for the second location, a quiet part
            that had clear potential for growth. Fast forward 10 more years, was becoming a popular destination
            for visitors from across the globe, and Gold Heaven was becoming more and more famous for its
            reputation for offering relaxing massages and high-end facials. We needed somewhere that would
            match these growing demands and mirror our vision for luxury as we transitioned from beach side
            boutique to a mainstay in the world of high-class spas. Then it clicked. Gold heaven SECOND
            location had been waiting for us all along.
            <br /><br />
            Memories of this time — ornate wooden furniture, books and chandeliers — are scattered throughout
            the spa, all paying homage to the history of this cherished home. Originally surrounded by expansive
            views of rice fields and little else, Gold heaven seamlessly blends past with present.
          </p>
          <div className="storySectionImg" style={{ backgroundImage: `url(${backImg})` }} />
        </div>
      </section>

      <section className="diffSection">
        <h2 className="diffSectionTitle reveal">What makes<br />Gold Heaven different</h2>
        <div className="diffGrid">
          {[
            { label: 'Our Team', title: 'Long Lasting Relationships', text: 'Many of our team members have been with us from the very beginning, and we take great pride in these long lasting relationships.' },
            { label: 'Our Luxurious Spa Parties', title: 'Celebrate in Style', text: 'When it comes to spa parties, nowhere does it like Gold heaven. Fine massage, artisanal grazing platters, exquisite high teas, chilled champagne.' },
            { label: 'Our Space', title: 'Evokes the Senses', text: 'Every element of Gold Heaven evokes the senses, with luscious tropical greenery, a rippling azure pool, draping linens, glints of gold and alluring scents.' },
            { label: 'Our Customer Service', title: 'Above and Beyond', text: 'We recognise that the way we deal with your requests goes a long way in shaping your experience, so we go above and beyond to accommodate your needs.' },
          ].map((d, i) => (
            <div key={i} className="reveal">
              <p className="diffCardLabel">{d.label}</p>
              <h3 className="diffCardTitle">{d.title}</h3>
              <p className="diffCardText">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="missionSection">
        <div className="missionSectionBg" style={{ backgroundImage: `url(${serumImg})` }} />
        <div className="missionSectionContent">
          <p className="missionSectionLabel reveal">Our Mission</p>
          <h2 className="missionSectionTitle reveal">
            To deliver spa &amp; Pool excellence for our customers, exceeding expectations so that
            every guest feels like <em>Gold.</em>
          </h2>
          <button className="missionSectionBtn reveal" onClick={() => onNavigate('Contact')}>
            Book Now
          </button>
        </div>
      </section>

      <section style={{ padding: '60px clamp(24px,8%,120px) 0', textAlign: 'center' }}>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(28px,5vw,60px)', color: 'var(--dark-brown)', fontWeight: 300, fontStyle: 'italic', marginBottom: 24 }} className="reveal">
          Serenity awaits no longer.
        </p>
        <button className="serenityCtaBtn reveal" onClick={() => onNavigate('Contact')}>
          <span className="serenityCtaBtnIcon">→</span> Book Now
        </button>
      </section>

      <FAQ />
      <Marquee />
      <Footer currentPage="About Us" onNavigate={onNavigate} />
    </>
  );
}

function TreatmentsPage({ onNavigate }) {
  useReveal();

  const pavilions = [
    {
      num: '01', title: 'Pools Pavilion',
      desc: 'Infinity systems, water engineering, mosaic edges, submerged lighting, and statement pool concepts presented with temple-axis composition and reflective surfaces.',
      tags: ['Smart filtration', 'Luxury builds', 'Water features'],
      img: gymImg,
    },
    {
      num: '02', title: 'Spa & Hammam',
      desc: 'Wellness ritual rooms, thermal journeys, marble benches, aroma products, and premium spa brands arranged like a modern Ottoman bath sequence.',
      tags: ['Steam therapy', 'Wellness brands', 'Thermal design'],
      img: handsImg,
    },
    {
      num: '03', title: 'Landscape',
      desc: 'Palm courts, stone pathways, shaded lounges, outdoor furniture, and irrigation innovation translated into a destination-like exhibition environment.',
      tags: ['Courtyard gardens', 'Outdoor living', 'Sustainable irrigation'],
      img: facegoldImg,
    },
  ];

  const schedule = [
    { time: '09:00', title: 'Opening ceremony: Water, stone, and hospitality', desc: 'A stage experience framed by courtyard arches, brass details, and illuminated tile-inspired panels.', zone: 'Main Forum' },
    { time: '11:30', title: 'Luxury pool futures', desc: 'Engineering, finishing materials, and immersive product reveals for high end aquatic projects.', zone: 'Pools' },
    { time: '14:00', title: 'Hammam revival in modern wellness', desc: 'How Turkish bath rituals are being redesigned for hospitality, resorts, and private residences.', zone: 'Spa' },
  ];

  return (
    <>
      <section className="pageHero">
        <div className="pageHeroBg" style={{ backgroundImage: `url(${beachImg})` }} />
        <div className="pageHeroOverlay" />
        <h1 className="pageHeroTitle">Treatments</h1>
      </section>

      <section className="pavilions">
        <div className="pavilionCards">
          {pavilions.map((p, i) => (
            <div key={i} className="pavilionCard reveal">
              <div className="pavilionCardImg" style={{ backgroundImage: `url(${p.img})` }} />
              <div className="pavilionCardBody">
                <span className="pavilionCardNum">{p.num}</span>
                <h3 className="pavilionCardTitle">{p.title}</h3>
                <p className="pavilionCardDesc">{p.desc}</p>
                <div className="pavilionCardTags">
                  {p.tags.map((t, j) => <span key={j} className="pavilionCardTag">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pavilionsTagline">
          <p className="pavilionsTaglineLabel reveal">Three Signature Zones</p>
          <h2 className="pavilionsTaglineTitle reveal">
            A spatial language built from courtyards, hammams, and oasis gardens.
          </h2>
          <p className="pavilionsTaglineSub reveal">
            Each pavilion can become one of the required website pages and later extend into
            dashboard modules, exhibitor views, and ticketing flows without losing the visual identity.
          </p>
        </div>

        <div className="schedule reveal">
          {schedule.map((s, i) => (
            <div key={i} className="scheduleItem">
              <span className="scheduleItemTime">{s.time}</span>
              <div>
                <p className="scheduleItemTitle">{s.title}</p>
                <p className="scheduleItemDesc">{s.desc}</p>
              </div>
              <span className="scheduleItemZone">{s.zone}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="serenityCta">
        <p className="serenityCtaTitle reveal">Serenity awaits no longer.</p>
        <button className="serenityCtaBtn reveal" onClick={() => onNavigate('Contact')}>
          <span className="serenityCtaBtnIcon">→</span> Book Now
        </button>
      </section>

      <FAQ />
      <Marquee />
      <Footer currentPage="Treatments" onNavigate={onNavigate} />
    </>
  );
}

function SpaPartiesPage({ onNavigate }) {
  useReveal();
  return (
    <>
      <section className="pageHero">
        <div className="pageHeroBg" style={{ backgroundImage: `url(${oil2Img})` }} />
        <div className="pageHeroOverlay" />
        <h1 className="pageHeroTitle">Spa Parties</h1>
      </section>

      <section style={{ padding: '80px clamp(24px,8%,120px)', textAlign: 'center' }}>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(22px,4vw,42px)', color: 'var(--dark-brown)', fontWeight: 300, lineHeight: 1.4, marginBottom: 28, maxWidth: 700, margin: '0 auto 28px' }} className="reveal">
          When it comes to spa parties,<br />nowhere does it quite like <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Gold Heaven.</em>
        </p>
        <p style={{ fontSize: 15, color: 'var(--text-warm)', lineHeight: 1.9, fontWeight: 300, maxWidth: 560, margin: '0 auto 40px' }} className="reveal">
          For those looking to make memories in style, celebrate with us and experience true indulgence
          with fine massage, artisanal grazing platters, exquisite high teas, chilled champagne, and fresh coconut water.
        </p>
        <button className="popupCta reveal" onClick={() => onNavigate('Contact')}>Book Your Party</button>
      </section>

      <section style={{ background: 'var(--cream)', padding: '80px clamp(24px,8%,120px)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 32 }}>
          {[
            { title: 'Fine Massage', desc: 'Expert therapists tailored to your group.' },
            { title: 'Artisanal Grazing', desc: 'Luxury grazing platters and high teas.' },
            { title: 'Chilled Champagne', desc: 'Celebrate with the finest bubbles.' },
            { title: 'Fresh Coconut Water', desc: 'Natural hydration at its finest.' },
          ].map((f, i) => (
            <div key={i} className="reveal" style={{ textAlign: 'center', padding: 30, background: 'white', borderRadius: 4 }}>
              <h3 className="diffCardTitle">{f.title}</h3>
              <p className="diffCardText">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <FAQ />
      <Marquee />
      <Footer currentPage="Spa Parties" onNavigate={onNavigate} />
    </>
  );
}

function ContactPage({ onNavigate }) {
  useReveal();
  return (
    <>
      <section className="pageHero">
        <div className="pageHeroBg" style={{ backgroundImage: `url(${getreadyImg})` }} />
        <div className="pageHeroOverlay" />
        <h1 className="pageHeroTitle">Contact us</h1>
      </section>

      <section className="serenityCta">
        <p className="serenityCtaTitle reveal">Serenity awaits no longer.</p>
        <button className="serenityCtaBtn reveal">
          <span className="serenityCtaBtnIcon">→</span> Book Now
        </button>
      </section>

      <FAQ />
      <Marquee />
      <Footer currentPage="Contact" onNavigate={onNavigate} />
    </>
  );
}

function NotFoundPage({ onNavigate }) {
  return (
    <>
      <div className="notFound">
        <div className="notFoundError">ERROR</div>
        <div className="notFoundCode">404</div>
        <button className="popupCta" style={{ marginTop: 60 }} onClick={() => onNavigate('Home')}>
          Back to Home
        </button>
      </div>
      <Marquee />
      <Footer currentPage="" onNavigate={onNavigate} />
    </>
  );
}

export default function Home() {
  const [stage, setStage] = useState('preloader');
  const [musicOn, setMusicOn] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [page, setPage] = useState('Home');

  const handlePreloaderDone = useCallback(() => setStage('splash'), []);

  const handleEnter = useCallback((withMusic) => {
    setStage('site');
    setMusicOn(withMusic);
    setTimeout(() => setShowPopup(true), 2500);
  }, []);

  const navigate = useCallback((p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const pages = {
    'Home': HomePage,
    'About Us': AboutPage,
    'Treatments': TreatmentsPage,
    'Spa Parties': SpaPartiesPage,
    'Contact': ContactPage,
    'FAQS': ContactPage,
  };
  const PageComponent = pages[page] || NotFoundPage;

  return (
    <>
      {stage === 'preloader' && <Preloader onDone={handlePreloaderDone} />}
      {stage === 'splash'    && <EntrySplash onEnter={handleEnter} />}
      {stage === 'site'      && (
        <>
          {showPopup && <ExhibitionPopup onClose={() => setShowPopup(false)} />}
          <Header currentPage={page} onNavigate={navigate} musicOn={musicOn} />
          <main style={{ paddingTop: 70 }}>
            <PageComponent onNavigate={navigate} />
          </main>
        </>
      )}
    </>
  );
}