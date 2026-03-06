import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import CategoryCard from "@/components/cards/CategoryCard";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/animation/ScrollReveal";
import { categories } from "@/data/products";
import { catalogUrl } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Prodotti",
  description:
    "Scopri tutti i prodotti Free Life Italia: crostate, frollini, biscotti, creme, snack salati e dolci delle feste. Senza glutine e senza lattosio.",
};

const mainCategories = categories.filter((c) => !c.seasonal);
const seasonalCategories = categories.filter((c) => c.seasonal);

export default function Prodotti() {
  return (
    <>
      {/* Header */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-primary-light to-background">
        <Container>
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
                I nostri <span className="text-primary">prodotti</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted leading-relaxed">
                Dalla colazione alla merenda, dal dolce al salato: scopri tutta
                la nostra gamma di bontà artigianali. Tutte naturalmente senza
                glutine e senza lattosio.
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Main Categories */}
      <section className="py-16 lg:py-20">
        <Container>
          <ScrollReveal>
            <SectionHeading
              title="Le nostre linee"
              subtitle="Cinque linee di prodotti per soddisfare ogni palato e ogni occasione."
            />
          </ScrollReveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mainCategories.map((cat, i) => (
              <CategoryCard
                key={cat.slug}
                name={cat.name}
                tagline={cat.tagline}
                image={cat.image}
                href={`/prodotti/${cat.slug}`}
                index={i}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Seasonal */}
      {seasonalCategories.length > 0 && (
        <section className="py-16 lg:py-20 bg-white">
          <Container>
            <ScrollReveal>
              <SectionHeading
                title="Edizioni Speciali"
                subtitle="I nostri dolci delle feste, per rendere ogni celebrazione buona per tutti."
              />
            </ScrollReveal>
            <div className="mt-14 grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {seasonalCategories.map((cat, i) => (
                <CategoryCard
                  key={cat.slug}
                  name={cat.name}
                  tagline={cat.tagline}
                  image={cat.image}
                  href={`/prodotti/${cat.slug}`}
                  index={i}
                  seasonal
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Catalog Download */}
      <section className="py-20 bg-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
        <Container className="relative text-center space-y-6">
          <ScrollReveal>
            <SectionHeading
              title="Vuoi vedere tutto?"
              subtitle="Scarica il catalogo completo con tutti i nostri prodotti, formati e informazioni dettagliate."
              light
            />
            <div className="pt-4">
              <Button href={catalogUrl} external variant="white">
                Scarica il Catalogo
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </Button>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </>
  );
}
