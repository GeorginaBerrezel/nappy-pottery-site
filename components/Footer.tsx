import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-col footer-brand">
          <h3>Nappy Pottery</h3>
          <p>
            Pièces faites main, en petites séries, avec une attention portée aux
            textures, aux émaux et aux formes du quotidien.
          </p>
        </div>

        <div className="footer-col footer-nav">
          <h4>Navigation</h4>
          <ul>
            <li>
              <Link href="/">Accueil</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col footer-contact">
          <h4>Contact</h4>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </p>
        </div>
      </div>

      <div className="site-footer-bottom">
        <span>© {year} Nappy Pottery</span>
        <span className="dot-divider">•</span>
        <span>Toutes les pièces sont réalisées à la main.</span>
      </div>
    </footer>
  );
}
