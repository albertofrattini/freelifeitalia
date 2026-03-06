import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/animation/ScrollReveal";

export const metadata: Metadata = {
  title: "Chi Siamo",
  description:
    "Free Life Italia nasce in un piccolo laboratorio artigianale a Paruzzaro, con la missione di rendere la pasticceria senza glutine buona per tutti.",
};

const values = [
  {
    title: "Qualità Artigianale",
    description:
      "Ogni prodotto nasce dalle mani esperte dei nostri artigiani, con ingredienti selezionati e lavorazioni curate nei minimi dettagli.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Buono per Tutti",
    description:
      "Senza glutine e senza lattosio non significa senza gusto. I nostri prodotti sono pensati per essere deliziosi per chiunque li assaggi.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: "Ascolto e Ricerca",
    description:
      "Ogni giorno ascoltiamo i bisogni dei nostri clienti per migliorare e innovare, mantenendo sempre la qualità al primo posto.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    title: "Made in Italy",
    description:
      "Produciamo tutto nel nostro laboratorio di Paruzzaro, nel cuore del Piemonte. Ogni prodotto è 100% italiano.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

export default function ChiSiamo() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-secondary-light to-background">
        <Container>
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
                Finalmente la bontà,{" "}
                <span className="text-primary">per tutti!</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted leading-relaxed">
                La nostra storia nasce dalla passione per la buona pasticceria e
                dalla voglia di renderla accessibile a tutti, senza rinunce.
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Story */}
      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ScrollReveal direction="left">
              <div className="relative rounded-[var(--radius-lg)] overflow-hidden aspect-[4/5] max-w-lg mx-auto lg:mx-0">
                <Image
                  src="https://www.freelifeitalia.it/_next/static/media/sacchetti-farina.be99948e.jpg"
                  alt="Il nostro laboratorio artigianale"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="space-y-6">
                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl leading-tight">
                  La nostra storia
                </h2>
                <p className="text-lg text-muted leading-relaxed">
                  Free Life nasce in un piccolo laboratorio artigianale dove, con
                  la massima qualità, bontà e freschezza, si producono prodotti
                  da forno per consumatori attenti ed esigenti.
                </p>
                <p className="text-lg text-muted leading-relaxed">
                  Una vocazione legata all&apos;ascolto e alla ricerca dei
                  bisogni dei propri clienti che, giorno dopo giorno, trovano in
                  Free Life un interlocutore attento ed accogliente.
                </p>
                <p className="text-lg text-muted leading-relaxed">
                  Nel nostro laboratorio di Paruzzaro, nel cuore del Piemonte,
                  ogni giorno diamo vita a prodotti che uniscono tradizione e
                  innovazione, con un unico obiettivo: il gusto, senza
                  compromessi.
                </p>
                <p className="text-xl font-heading font-bold text-foreground">
                  Una missione da sempre: rendere la pasticceria senza glutine
                  buona per tutti!
                </p>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-white">
        <Container>
          <ScrollReveal>
            <SectionHeading
              title="I nostri valori"
              subtitle="Quello in cui crediamo guida ogni scelta, dalla selezione degli ingredienti al prodotto finito."
            />
          </ScrollReveal>
          <div className="mt-14 grid sm:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.1}>
                <div className="flex gap-5 p-6 rounded-[var(--radius-lg)] bg-background h-full">
                  <div className="shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-light text-primary">
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Mission Quote */}
      <section className="py-20 lg:py-28 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
        <Container className="relative text-center">
          <ScrollReveal>
            <blockquote className="max-w-3xl mx-auto">
              <p className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                &ldquo;Per tutti, prima di tutto.&rdquo;
              </p>
              <footer className="mt-6 text-white/70 text-lg">
                — Free Life Italia
              </footer>
            </blockquote>
          </ScrollReveal>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <Container className="text-center space-y-6">
          <ScrollReveal>
            <SectionHeading
              title="Scopri i nostri prodotti"
              subtitle="Esplora la nostra gamma completa di bontà artigianali, tutte senza glutine e senza lattosio."
            />
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <Button href="/prodotti">Vedi i Prodotti</Button>
              <Button href="/contatti" variant="outline">
                Contattaci
              </Button>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </>
  );
}
