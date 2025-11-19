import "../../styles/pages/contact.css";
import ContactForm from "@/components/ContactForm";

const INSTAGRAM_URL = "https://www.instagram.com/nappy_pottery/";

export default function Page() {
  return (
    <main className="contact-page">
      <section className="contact-intro">
        <h1>Contact</h1>
        <p>
          Pour toute question, commande spéciale ou demande de collaboration
          autour de Nappy Pottery, tu peux utiliser le formulaire ci-dessous.
        </p>
        <p>
          Tu peux aussi écrire directement à{" "}
          <a href="mailto:contact@nappy-pottery.ch">
            contact@nappy-pottery.ch
          </a>{" "}
          ou passer par Instagram :{" "}
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            @nappy_pottery
          </a>
          .
        </p>
      </section>
      <ContactForm />
    </main>
  );
}
