import "../styles/pages/home.css";
import Image from "next/image";
import Link from "next/link";

const INSTAGRAM_URL = "https://www.instagram.com/nappy_pottery/";

export default function Page() {
  return (
    <main>
      <section
        className="hero-banner"
        aria-label="Pièces de céramique Nappy Pottery"
      >
        <div className="hero-banner-image">
          <Image
            src="/images/nappy-hero-1.png"
            alt="Pièces de céramique Nappy Pottery"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      </section>

      <section className="home-intro" aria-labelledby="home-intro-title">
        <div className="home-intro-text">
          <h1 id="home-intro-title">Nappy Pottery</h1>

          <p>
            Nappy : Natural &amp; Happy. Pièces en céramique tournées et
            émaillées à la main, pensées pour le quotidien.
          </p>

          <p>
            Tasses, bols, petits vases et objets uniques, réalisés en petites
            séries avec une attention particulière aux textures et aux
            détails de tournage.
          </p>

          <div className="home-intro-actions">
            <Link href="/contact" className="btn">
              Me contacter
            </Link>

            <a
              className="btn btn-outline home-wa-btn"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
            >
              Voir plus sur Instagram
            </a>
          </div>
        </div>

        <div className="home-intro-image">
          <Image
            src="/images/nappy-grid-1.png"
            alt="Exemples de pièces Nappy Pottery"
            width={600}
            height={600}
          />
        </div>
      </section>
    </main>
  );
}
