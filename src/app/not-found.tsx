import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-32 lg:py-40">
      <Container className="text-center space-y-6">
        <p className="text-8xl font-heading font-extrabold text-primary/20">
          404
        </p>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl">
          Oops! Pagina non trovata
        </h1>
        <p className="text-lg text-muted max-w-md mx-auto">
          Sembra che questa pagina si sia sbriciata come un biscotto. Torna alla
          home per ritrovare la strada!
        </p>
        <Button href="/">Torna alla Home</Button>
      </Container>
    </section>
  );
}
