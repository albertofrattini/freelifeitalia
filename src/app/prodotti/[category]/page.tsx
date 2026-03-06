import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Container from "@/components/layout/Container";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ProductCard from "@/components/cards/ProductCard";
import ScrollReveal from "@/components/animation/ScrollReveal";
import { getCategoryBySlug, getAllCategorySlugs } from "@/data/products";
import { catalogUrl } from "@/data/navigation";

type Props = {
  params: Promise<{ category: string }>;
};

export async function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ category: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const hasProducts = category.products.length > 0;

  return (
    <>
      {/* Header */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-secondary-light to-background">
        <Container className="space-y-6">
          <ScrollReveal>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Prodotti", href: "/prodotti" },
                { label: category.name },
              ]}
            />
            <div className="grid lg:grid-cols-2 gap-10 items-center mt-8">
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Senza Glutine</Badge>
                  <Badge variant="secondary">Senza Lattosio</Badge>
                  {category.seasonal && (
                    <Badge variant="accent">Stagionale</Badge>
                  )}
                </div>
                <h1 className="font-heading font-extrabold text-4xl sm:text-5xl leading-tight">
                  {category.name}
                </h1>
                <p className="text-lg text-muted leading-relaxed">
                  {category.description}
                </p>
                {!hasProducts && (
                  <Button href={catalogUrl} external>
                    Scarica il Catalogo
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </Button>
                )}
              </div>
              <div className="relative rounded-[var(--radius-lg)] overflow-hidden aspect-[3/4] max-w-md mx-auto lg:mx-0">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Products Grid (if category has products) */}
      {hasProducts && (
        <section className="py-16 lg:py-20">
          <Container>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.products.map((product, i) => (
                <ScrollReveal key={product.slug} delay={i * 0.08}>
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* No products — catalog prompt */}
      {!hasProducts && (
        <section className="py-16 lg:py-20">
          <Container>
            <ScrollReveal>
              <div className="max-w-2xl mx-auto text-center space-y-4 bg-white rounded-[var(--radius-lg)] p-10 shadow-sm">
                <h2 className="font-heading font-bold text-2xl">
                  Scopri tutta la gamma
                </h2>
                <p className="text-muted leading-relaxed">
                  Tutti i prodotti della linea {category.name} sono disponibili
                  nel nostro catalogo completo. Scaricalo per scoprire
                  varietà, formati e informazioni dettagliate.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <Button href={catalogUrl} external>
                    Scarica il Catalogo
                  </Button>
                  <Button href="/contatti" variant="outline">
                    Richiedi Informazioni
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </Container>
        </section>
      )}

      {/* Contact CTA */}
      <section className="py-16 lg:py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
        <Container className="relative text-center space-y-6">
          <ScrollReveal>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
              Interessato ai nostri prodotti?
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Che tu abbia un bar, una pasticceria o un negozio, contattaci per
              scoprire come portare Free Life nel tuo locale.
            </p>
            <div className="pt-2">
              <Button href="/contatti" variant="white">
                Contattaci
              </Button>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </>
  );
}
