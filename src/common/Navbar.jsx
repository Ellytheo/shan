import { useEffect, useRef, useState } from "react";
import { IoCloseOutline, IoMenuOutline } from "react-icons/io5";
import logoImage from "../images/logo.png";
import BookingModal from "../components/Booking";
import 'bootstrap-icons/font/bootstrap-icons.css';

// ─── styles (plain JS object, injected as <style> tag) ───────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600&display=swap');

  /* ── NAV WRAPPER (provides the side margins so nav floats) ── */
  .sv-nav-wrap {
    position: fixed;
    top: 4px;
    left: 0;
    right: 0;
    z-index: 1000;
    padding: 0 20px;
    pointer-events: none;  /* let clicks pass through the wrapper gap */
    font-family: 'Inter', sans-serif;
  }

  /* ── NAV ROOT (the visible pill) ── */
  .sv-nav {
    pointer-events: auto;
    background: rgba(185, 245, 235, 0.12);
    backdrop-filter: blur(28px) saturate(180%);
    -webkit-backdrop-filter: blur(28px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.31);
    border-radius: 20px;
    box-shadow: 0 8px 32px rgba(31, 38, 135, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.44);
    overflow: visible;
    position: relative;
  }

  /* glass sheen overlay */
  .sv-nav::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 20px;
    background: linear-gradient(
      135deg,
      rgba(255,255,255,0.35) 0%,
      rgba(255,255,255,0.08) 40%,
      rgba(255,255,255,0.02) 100%
    );
    pointer-events: none;
  }

  /* ── INNER WRAPPER ── */
  .sv-nav__inner {
    padding: 0 20px;
    height: 70px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
    transition: height 0.3s ease, padding 0.3s ease;
  }

  @media (max-width: 768px) {
    .sv-nav__inner {
      height: 58px;
    }
  }

  @media (max-width: 480px) {
    .sv-nav__inner {
      height: 52px;
      padding: 0 12px;
    }
    .sv-nav-wrap {
      padding: 0 10px;
    }
  }

  /* ── LOGO ── */
  .sv-nav__logo {
    display: flex;
    align-items: center;
    gap: 20px;
    text-decoration: none;
    flex-shrink: 0;
  }

  .sv-nav__logo-img {
    height: 66px;
    width: auto;
    object-fit: contain;
    border-radius: 10px;
    transition: transform 0.3s ease, filter 0.3s ease, height 0.3s ease;
    filter: drop-shadow(0 0 8px rgba(173,216,230,0.6)) drop-shadow(0 0 16px rgba(135,206,250,0.4));
  }

  @media (max-width: 768px) {
    .sv-nav__logo-img {
      height: 48px;
    }
  }

  @media (max-width: 480px) {
    .sv-nav__logo-img {
      height: 42px;
    }
  }


  .sv-nav__logo-text {
    font-family: 'Playfair Display', serif;
    font-size: 50px;
    font-weight: 700;
    color: #064e26;
    letter-spacing: 0.75px;
    line-height: 1;
  }

  .sv-nav__logo-sub {
    font-family: 'Inter', sans-serif;
    font-size: 9px;
    font-weight: 500;
    color: #F58220;
    letter-spacing: 2px;
    text-transform: uppercase;
    display: block;
    margin-top: 3px;
  }

  /* ── DESKTOP LINKS ── */
  .sv-nav__links {
    display: flex;
    align-items: center;
    gap: 2px;
  }

  @media (max-width: 768px) {
    .sv-nav__links { display: none; }
  }

  .sv-nav__link {
    position: relative;
    font-family: 'Playfair Display', cursive, 'Inter', sans-serif;
    font-size: 18px;
    font-weight: 600;
    color: #F58220;
    text-decoration: none;
    padding: 8px 14px;
    border-radius: 8px;
    transition: color 0.25s ease, background 0.25s ease, transform 0.2s ease;
  }

  .sv-nav__link::after {
    content: '';
    position: absolute;
    bottom: 3px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 3px;
    background: linear-gradient(90deg, #0F8F46, #F58220, #0F8F46);
    border-radius: 2px;
    transition: width 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
  }

  .sv-nav__link--active {
    color: #0F8F46 !important;
  }

  .sv-nav__link--active::after {
    width: 60% !important;
    box-shadow: 0 0 8px rgba(15,143,70,0.3);
  }

  /* ── BOOK CTA BUTTON ── */
  .sv-nav__book-btn {
    font-family: 'Playfair Display', serif;
    font-size: 15px;
    font-weight: 700;
    color: #fff;
    background: linear-gradient(135deg, #0F8F46 0%, #1ab55a 100%);
    border: none;
    padding: 8px 20px;
    border-radius: 30px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: 6px;
    box-shadow: 0 4px 14px rgba(15,143,70,0.35);
    transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s;
    flex-shrink: 0;
    white-space: nowrap;
  }
  .sv-nav__book-btn:hover {
    background: linear-gradient(135deg, #e53e3e 0%, #c53030 100%);
    transform: translateY(-2px);
    box-shadow: 0 8px 22px rgba(197,48,48,0.45);
  }
  .sv-nav__book-btn:active { transform: scale(0.97); }

  @media (max-width: 768px) {
    .sv-nav__book-btn { display: none; }
  }

  /* ── MOBILE BOOK LINK ── */
  .sv-nav__drawer-book {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 700;
    color: #fff;
    background: linear-gradient(135deg, #0F8F46 0%, #1ab55a 100%);
    border: none;
    text-decoration: none;
    padding: 12px 8px;
    display: flex;
    align-items: center;
    gap: 10px;
    border-radius: 12px;
    margin-top: 6px;
    cursor: pointer;
    width: 100%;
    justify-content: flex-start;
    box-shadow: 0 4px 14px rgba(15,143,70,0.28);
    transition: opacity 0.2s;
    text-shadow: 0 1px 2px rgba(0,0,0,0.15);
  }
  .sv-nav__drawer-book:hover {
    background: linear-gradient(135deg, #e53e3e 0%, #c53030 100%);
    box-shadow: 0 6px 18px rgba(197,48,48,0.38);
  }

  /* ── HAMBURGER ── */
  .sv-nav__hamburger {
    display: none;
    position: relative; z-index: 1002; background: rgba(255, 255, 255, 0.92); border-radius: 10px; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.22);
    border: none;
    color: #064e26;
    font-size: 32px;
    cursor: pointer;
    padding: 4px 8px;
    transition: color 0.3s ease, transform 0.2s ease;
    line-height: 1;
  }

  @media (max-width: 768px) {
    .sv-nav__hamburger { display: flex; align-items: center; }
  }

  /* ── MOBILE DRAWER ── */
  .sv-nav__drawer {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: calc(100% + 8px);
    right: 8px;
    left: auto;
    width: 180px;
    min-width: 180px;
    max-width: 220px;
    background: rgba(185,245,235,0.95);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255,255,255,0.3);
    border-radius: 16px;
    box-shadow: 0 12px 32px rgba(31,38,135,0.18);
    padding: 0 16px;
    gap: 0;

    max-height: 0;
    overflow: hidden;
    opacity: 0;
    pointer-events: none;
    transition: max-height 0.4s cubic-bezier(0.25,0.8,0.25,1),
                opacity 0.3s ease,
                padding 0.35s ease;
  }

  @media (max-width: 768px) {
    .sv-nav__drawer {
      width: 180px;
      min-width: 180px;
      max-width: 220px;
      right: 8px;
      left: auto;
      display: flex;
      width: min(280px, calc(100% - 20px));
      right: 10px;
      left: auto;
    }

    .sv-nav__drawer--open {
      max-height: 500px;
      opacity: 1;
      padding: 12px 16px 18px;
      pointer-events: auto;
    }
  }

  .sv-nav__drawer-link {
    font-family: 'Playfair Display', serif, 'Inter', sans-serif;
    font-size: 24px;
    font-weight: 700;
    color: #F58220;
    text-decoration: none;
    padding: 11px 8px;
    border-bottom: 1px solid rgba(15,143,70,0.12);
    display: flex;
    align-items: center;
    gap: 10px;
    transition: color 0.2s ease, padding-left 0.2s ease;
    position: relative; z-index: 1002; background: rgba(255, 255, 255, 0.92); border-radius: 10px; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.22);
    text-shadow: 0 1px 2px rgba(255,255,255,0.8);
  }

  .sv-nav__drawer-link:last-child { border-bottom: none; }

  .sv-nav__drawer-link--active {
    color: #0F8F46 !important;
    padding-left: 14px !important;
    background: rgba(15,143,70,0.05) !important;
    font-weight: 800;
  }

  .sv-nav__drawer-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #0F8F46;
    flex-shrink: 0;
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  .sv-nav__drawer-link--active .sv-nav__drawer-dot {
    opacity: 1 !important;
  }

  @media (hover: hover) {
    .sv-nav__logo:hover .sv-nav__logo-img {
      transform: scale(1.05);
      filter: drop-shadow(0 0 12px rgba(135,206,250,0.7)) drop-shadow(0 0 20px rgba(173,216,230,0.5));
    }
    .sv-nav__link:hover {
      color: #064e26;
      transform: translateY(-2px);
    }
    .sv-nav__link:hover::after {
      width: 60%;
    }
    .sv-nav__hamburger:hover {
      color: #F58220;
      transform: scale(1.1);
    }
    .sv-nav__drawer-link:hover {
      color: #064e26;
      padding-left: 14px;
      background: rgba(15,143,70,0.05);
    }
    .sv-nav__drawer-link:hover .sv-nav__drawer-dot {
      opacity: 1;
    }
  }
`;

// ─── nav items ───────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "home",      label: "Home" },
  { id: "about",     label: "About" },
  { id: "rooms",     label: "Rooms" },
  { id: "amenities", label: "Amenities" },
  { id: "contact",   label: "Contact" },
  { id: "gallery",   label: "Gallery" },
];
// Note: "booking" is intentionally removed — it now lives in the modal

const getInitialSection = () => {
  const hash = window.location.hash.replace(/^#/, "");
  const validIds = NAV_ITEMS.map((item) => item.id);
  if (hash && validIds.includes(hash)) {
    return hash;
  }
  const saved = sessionStorage.getItem("activeSection");
  if (saved && validIds.includes(saved)) {
    return saved;
  }
  return "home";
};

// ─── component ───────────────────────────────────────────────────────────────
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(getInitialSection);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preRoom, setPreRoom] = useState(null);
  const styleRef = useRef(null);

  // inject styles once
  useEffect(() => {
    if (!styleRef.current) {
      const tag = document.createElement("style");
      tag.id = "sv-nav-styles";
      tag.textContent = css;
      document.head.appendChild(tag);
      styleRef.current = tag;
    }
    return () => {
      // leave style tag in place to avoid flash on HMR
    };
  }, []);

  // Listen for open-booking custom events (dispatched by room cards / modals)
  useEffect(() => {
    const handler = (e) => {
      setPreRoom(e.detail?.room || null);
      setBookingOpen(true);
    };
    window.addEventListener("open-booking", handler);
    return () => window.removeEventListener("open-booking", handler);
  }, []);

  // helper to get dynamic navbar offset based on screen width
  const getNavbarHeight = () => {
    if (window.innerWidth <= 480) return 60;
    if (window.innerWidth <= 768) return 66;
    return 78;
  };

  // Restore scroll position to active section on initial page load / refresh
  useEffect(() => {
    if (window.location.pathname !== "/") return;

    const initialId = getInitialSection();
    if (initialId && initialId !== "home") {
      const scrollToTarget = () => {
        const el = document.getElementById(initialId);
        if (el) {
          const navbarHeight = getNavbarHeight();
          const elementPosition = el.getBoundingClientRect().top + window.scrollY;
          const offsetPosition = elementPosition - navbarHeight;
          window.scrollTo({
            top: offsetPosition,
            behavior: "instant",
          });
        }
      };

      scrollToTarget();
      const t1 = setTimeout(scrollToTarget, 50);
      const t2 = setTimeout(scrollToTarget, 200);
      const t3 = setTimeout(scrollToTarget, 500);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }
  }, []);

  // scroll spy
  useEffect(() => {
    const ids = NAV_ITEMS.map((i) => i.id);
    const handleScroll = () => {
      // Check if we've scrolled to the bottom of the page
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;
      let current = ids[0];
      if (isAtBottom) {
        current = ids[ids.length - 1];
      } else {
        const navbarHeight = getNavbarHeight();
        const offset = window.scrollY + navbarHeight + 15; // 15px buffer to guarantee section is active
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= offset) {
            current = id;
          }
        }
      }
      setActive(current);
      sessionStorage.setItem("activeSection", current);

      if (window.location.pathname === "/") {
        const currentHash = window.location.hash.replace(/^#/, "");
        if (currentHash !== current) {
          window.history.replaceState(null, null, `/#${current}`);
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    if (window.location.pathname !== "/") {
      // Allow default router navigation to homepage hash
      return;
    }
    
    e.preventDefault();

    setActive(id);
    sessionStorage.setItem("activeSection", id);

    // Update url hash without refreshing the page
    window.history.pushState(null, null, `/#${id}`);

    const el = document.getElementById(id);
    if (el) {
      const navbarHeight = getNavbarHeight();
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };


  return (
    <>
      <div className="sv-nav-wrap">
        <nav className="sv-nav" aria-label="Main navigation">
          <div className="sv-nav__inner">

            {/* ── LOGO ── */}
            <a
              className="sv-nav__logo"
              href="/#home"
              onClick={(e) => handleLinkClick(e, "home")}
              aria-label="Shanvilla – go to home"
            >
              <img
                className="sv-nav__logo-img"
                src={logoImage}
                alt="Shanvilla logo"
              />
            </a>

            {/* ── DESKTOP LINKS ── */}
            <div className="sv-nav__links" aria-label="Site sections">
              {NAV_ITEMS.map(({ id, label }) => (
                <a
                  key={id}
                  className={`sv-nav__link${active === id ? " sv-nav__link--active" : ""}`}
                  href={`/#${id}`}
                  onClick={(e) => handleLinkClick(e, id)}
                  aria-current={active === id ? "page" : undefined}
                >
                  {label}
                </a>
              ))}
              {/* Book CTA */}
              <button
                id="navbar-book-btn"
                className="sv-nav__book-btn"
                onClick={() => { setPreRoom(null); setBookingOpen(true); }}
                aria-label="Open booking modal"
              >
                <i className="bi bi-calendar-check" />
                Book
              </button>
            </div>

            {/* ── HAMBURGER ── */}
            <button
              type="button"
              className="sv-nav__hamburger"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="sv-mobile-drawer"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <IoCloseOutline /> : <IoMenuOutline />}
            </button>
          </div>

          {/* ── MOBILE DRAWER ── */}
          <div
            id="sv-mobile-drawer"
            className={`sv-nav__drawer${open ? " sv-nav__drawer--open" : ""}`}
            role="menu"
            aria-hidden={!open}
          >
            {NAV_ITEMS.map(({ id, label }) => (
              <a
                key={id}
                className={`sv-nav__drawer-link${active === id ? " sv-nav__drawer-link--active" : ""}`}
                href={`/#${id}`}
                role="menuitem"
                onClick={(e) => handleLinkClick(e, id)}
                aria-current={active === id ? "page" : undefined}
              >
                <span className="sv-nav__drawer-dot" aria-hidden="true" />
                {label}
              </a>
            ))}
            {/* Mobile Book CTA */}
            <button
              id="mobile-book-btn"
              className="sv-nav__drawer-book"
              role="menuitem"
              onClick={() => { setPreRoom(null); setBookingOpen(true); setOpen(false); }}
              aria-label="Open booking modal"
            >
              <i className="bi bi-calendar-check" />
              Book Now
            </button>
          </div>
        </nav>
      </div>

      {/* ── Centralized Booking Modal ── */}
      <BookingModal
        open={bookingOpen}
        onClose={() => { setBookingOpen(false); setPreRoom(null); }}
        preRoom={preRoom}
      />
    </>
  );
};

export default Navbar;