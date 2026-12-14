import { useEffect, useRef, useState } from "react";
import { PROFILE, SCENES } from "../data/portfolio";
import { jumpToScene, scrollToArchive, scrollToTop } from "../lib/navigation";

const pad = (n: number) => String(n).padStart(2, "0");

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M4.2 11.8 11.8 4.2M5.6 4.2h6.2v6.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuGlyph({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
      {open ? (
        <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      ) : (
        <>
          <path d="M3 6.5h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M3 13.5h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export default function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pending = useRef<(() => void) | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // Run a queued scroll once the menu has released the body scroll lock.
  useEffect(() => {
    if (menuOpen) return;
    const run = pending.current;
    pending.current = null;
    if (run) run();
  }, [menuOpen]);

  const goToScene = (index: number) => {
    if (menuOpen) {
      pending.current = () => jumpToScene(index);
      setMenuOpen(false);
    } else {
      jumpToScene(index);
    }
  };

  const goToArchive = () => {
    if (menuOpen) {
      pending.current = scrollToArchive;
      setMenuOpen(false);
    } else {
      scrollToArchive();
    }
  };

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-menu-open" : ""}`}>
        <a
          href="#top"
          className="site-brand"
          aria-label={`${PROFILE.name} — back to the top`}
          onClick={(event) => {
            event.preventDefault();
            if (menuOpen) setMenuOpen(false);
            scrollToTop();
          }}
        >
          <span className="brand-copy">
            <strong>{PROFILE.name}</strong>
            <small>{PROFILE.role}</small>
          </span>
        </a>

        <nav className="topnav" aria-label="Primary">
          {SCENES.map((scene, index) => (
            <button key={scene.id} type="button" className="topnav__item" onClick={() => goToScene(index)}>
              {scene.label}
            </button>
          ))}
        </nav>

        <div className="site-header__actions">
          <button type="button" className="topbar-cta" onClick={() => goToScene(SCENES.length - 1)}>
            <span>Let&apos;s talk</span>
            <ArrowUpRight />
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuGlyph open={menuOpen} />
          </button>
        </div>
      </header>

      <div id="site-menu" className="mobile-menu" aria-hidden={!menuOpen} inert={!menuOpen}>
        <div className="mobile-menu__inner">
          <p className="mobile-menu__kicker">
            <span aria-hidden="true">01 — 07</span> Flight path
          </p>
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {SCENES.map((scene, index) => (
              <button key={scene.id} type="button" className="mobile-nav__item" onClick={() => goToScene(index)}>
                <span className="mobile-nav__num" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <span className="mobile-nav__label">{scene.label}</span>
                <span className="mobile-nav__arrow" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </button>
            ))}
            <button type="button" className="mobile-nav__item mobile-nav__item--muted" onClick={goToArchive}>
              <span className="mobile-nav__num" aria-hidden="true">
                07
              </span>
              <span className="mobile-nav__label">Case notes</span>
              <span className="mobile-nav__arrow" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </button>
          </nav>
          <div className="mobile-menu__foot">
            <a className="mobile-menu__mail" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
              <ArrowUpRight />
            </a>
            <a className="mobile-menu__mail mobile-menu__mail--phone" href={`tel:${PROFILE.phoneHref}`}>
              {PROFILE.phone}
            </a>
            <p>
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
