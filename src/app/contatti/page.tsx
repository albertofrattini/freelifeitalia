import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import ContactForm from "@/components/forms/ContactForm";
import ScrollReveal from "@/components/animation/ScrollReveal";
import { companyInfo } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Contatti",
  description:
    "Contatta Free Life Italia per informazioni sui prodotti, ordini e collaborazioni. Siamo a Paruzzaro (NO), Italia.",
};

export default function Contatti() {
  return (
    <>
      {/* Header */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-accent-light to-background">
        <Container>
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
                Parliamoci<span className="text-primary">!</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted leading-relaxed">
                Hai un bar, una pasticceria o un negozio? Oppure vuoi
                semplicemente saperne di più? Scrivici, siamo qui per te.
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Form + Info */}
      <section className="py-16 lg:py-20">
        <Container>
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <div className="bg-white rounded-[var(--radius-lg)] p-6 sm:p-8 shadow-sm">
                  <h2 className="font-heading font-bold text-2xl mb-6">
                    Inviaci un messaggio
                  </h2>
                  <ContactForm />
                </div>
              </ScrollReveal>
            </div>

            {/* Info */}
            <div className="lg:col-span-2">
              <ScrollReveal delay={0.1}>
                <div className="space-y-8">
                  <div>
                    <h3 className="font-heading font-bold text-lg mb-3">
                      Dove siamo
                    </h3>
                    <address className="not-italic text-muted leading-relaxed space-y-1">
                      <p className="font-semibold text-foreground">
                        {companyInfo.name}
                      </p>
                      <p>{companyInfo.address}</p>
                      <p>
                        {companyInfo.city}, {companyInfo.zip}
                      </p>
                      <p>{companyInfo.country}</p>
                    </address>
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-lg mb-3">
                      Email
                    </h3>
                    <a
                      href={`mailto:${companyInfo.email}`}
                      className="text-primary hover:text-primary-dark transition-colors font-medium"
                    >
                      {companyInfo.email}
                    </a>
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-lg mb-3">
                      Per chi è pensato
                    </h3>
                    <ul className="space-y-2 text-muted">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">&#10003;</span>
                        Bar e caffetterie
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">&#10003;</span>
                        Pasticcerie e panifici
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">&#10003;</span>
                        Negozi specializzati
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">&#10003;</span>
                        Distributori e grossisti
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">&#10003;</span>
                        Chiunque sia curioso!
                      </li>
                    </ul>
                  </div>

                  {/* Map */}
                  <div className="rounded-[var(--radius-lg)] overflow-hidden bg-border aspect-video">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2791.8!2d8.5133!3d45.7364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4786628f0c3cdff7%3A0x9a3f1b0be8c8e321!2sVia%20Borgomanero%2C%2028%2C%2028040%20Paruzzaro%20NO!5e0!3m2!1sit!2sit!4v1700000000000!5m2!1sit!2sit"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Posizione Free Life Italia"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
