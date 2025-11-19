"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen((v) => !v);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="site-brand">
          <Link href="/" className="site-title" onClick={close}>
            Nappy Pottery
          </Link>
        </div>

        <nav className="nav-primary" aria-label="Navigation principale">
          <ul className="nav-links">
            <li>
              <Link href="/" onClick={close}>
                Accueil
              </Link>
            </li>
            <li>
              <Link href="/contact" onClick={close}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="nav-contacts">
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>

        <button
          className={`burger ${open ? "open" : ""}`}
          onClick={toggle}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <span className="burger-line" />
          <span className="burger-line" />
          <span className="burger-line" />
        </button>
      </div>

      <nav
        className={`mobile-menu ${open ? "open" : ""}`}
        aria-label="Menu mobile"
      >
        <Link href="/" onClick={close}>
          Accueil
        </Link>
        <Link href="/contact" onClick={close}>
          Contact
        </Link>
        <a href={`mailto:${site.email}`} onClick={close}>
          Email
        </a>
        <a href={site.instagram} target="_blank" rel="noreferrer" onClick={close}>
          Instagram
        </a>
      </nav>
    </header>
  );
}
