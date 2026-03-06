import Image from "next/image";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import SectionHeading from "@/components/ui/SectionHeading";
import CategoryCard from "@/components/cards/CategoryCard";
import ValuePropCard from "@/components/cards/ValuePropCard";
import ScrollReveal from "@/components/animation/ScrollReveal";
import { categories } from "@/data/products";
import { catalogUrl } from "@/data/navigation";

function HandmadeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function GlutenFreeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12l3 3 5-5" />
    </svg>
  );
}

function ReadyIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 010 8h-1" />
      <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
      <line x1="6" y1="1" x2="6" y2="4" />
      <line x1="10" y1="1" x2="10" y2="4" />
      <line x1="14" y1="1" x2="14" y2="4" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-background via-primary-light to-background">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, var(--color-primary) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <Container className="relative py-20 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 max-w-xl">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Senza Glutine</Badge>
                <Badge variant="secondary">Senza Lattosio</Badge>
              </div>
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] text-foreground">
                Buoni.{" "}
                <span className="text-primary">Per tutti.</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted leading-relaxed">
                Prodotti di pasticceria artigianale realizzati in Italia, pronti
                da gustare, deliziosi per tutti. Naturalmente senza glutine e
                senza lattosio.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button href="/prodotti">Scopri i prodotti</Button>
                <Button variant="outline" href="/contatti">
                  Contattaci
                </Button>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative aspect-square max-w-lg mx-auto">
                <div className="absolute inset-4 rounded-full bg-primary/10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Image
                    src="https://www.freelifeitalia.it/_next/static/media/logo-free.eaad3e2d.png"
                    alt="Free Life Italia"
                    width={400}
                    height={400}
                    className="relative z-10 drop-shadow-2xl"
                    priority
                  />
                </div>
                <Image
                  src="https://www.freelifeitalia.it/_next/static/media/baci.8e3cb191.jpg"
                  alt="Biscotti Free Life"
                  width={180}
                  height={180}
                  className="absolute -left-4 top-8 rounded-[var(--radius-lg)] shadow-xl rotate-[-6deg] z-20"
                />
                <Image
                  src="https://www.freelifeitalia.it/_next/static/media/frollino.b5236dea.png"
                  alt="Frollino Free Life"
                  width={160}
                  height={160}
                  className="absolute -right-4 bottom-12 rounded-[var(--radius-lg)] shadow-xl rotate-[6deg] z-20"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Value Props */}
      <section className="py-20 bg-white">
        <Container>
          <div className="grid sm:grid-cols-3 gap-6">
            <ValuePropCard
              index={0}
              icon={<HandmadeIcon />}
              title="Artigianali e Italiani"
              description="Prodotti nati in un piccolo laboratorio a Paruzzaro, con ingredienti selezionati e tanta passione."
            />
            <ValuePropCard
              index={1}
              icon={<GlutenFreeIcon />}
              title="Senza Glutine e Lattosio"
              description="Naturalmente senza glutine e senza lattosio, senza compromessi sul gusto."
            />
            <ValuePropCard
              index={2}
              icon={<ReadyIcon />}
              title="Pronti da Gustare"
              description="Dalla colazione alla merenda, un momento di bontà in ogni occasione."
            />
          </div>
        </Container>
      </section>

      {/* Snack Wall — Product Categories */}
      <section className="py-20 lg:py-28">
        <Container>
          <ScrollReveal>
            <SectionHeading
              title="Soddisfiamo i gusti di tutti"
              subtitle="Scopri le nostre linee di prodotti: dolci, salati e irresistibili, tutti senza glutine e senza lattosio."
            />
          </ScrollReveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <CategoryCard
                key={cat.slug}
                name={cat.name}
                tagline={cat.tagline}
                image={cat.image}
                href={`/prodotti/${cat.slug}`}
                index={i}
                seasonal={cat.seasonal}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* About Teaser */}
      <section className="py-20 lg:py-28 bg-secondary-light">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div className="relative rounded-[var(--radius-lg)] overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0">
                <Image
                  src="https://www.freelifeitalia.it/_next/static/media/sacchetti-farina.be99948e.jpg"
                  alt="Il nostro laboratorio"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="space-y-6">
                <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                  Finalmente la bontà,{" "}
                  <span className="text-primary">per tutti!</span>
                </h2>
                <p className="text-lg text-muted leading-relaxed">
                  Free Life nasce in un piccolo laboratorio artigianale dove, con
                  la massima qualità, bontà e freschezza, si producono prodotti
                  da forno per consumatori attenti ed esigenti.
                </p>
                <p className="text-lg font-semibold text-foreground">
                  Una missione da sempre: rendere la pasticceria senza glutine
                  buona per tutti!
                </p>
                <Button href="/chi-siamo" variant="secondary">
                  Scopri chi siamo
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Catalog Download Banner */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
        <Container className="relative text-center space-y-6">
          <ScrollReveal>
            <SectionHeading
              title="Sfoglia il nostro catalogo"
              subtitle="Scarica il catalogo completo per scoprire tutta la nostra gamma di prodotti artigianali senza glutine e senza lattosio."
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

      {/* Contact Teaser */}
      <section className="py-20 lg:py-28">
        <Container className="text-center space-y-6">
          <ScrollReveal>
            <SectionHeading
              title="Vuoi saperne di più?"
              subtitle="Che tu sia un bar, una pasticceria o semplicemente curioso, siamo qui per te."
            />
            <div className="pt-4">
              <Button href="/contatti">Contattaci</Button>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </>
  );
}
