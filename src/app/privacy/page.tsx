import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import { companyInfo } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Informativa sulla privacy di Free Life Italia Srl.",
};

export default function Privacy() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="max-w-3xl mx-auto space-y-8">
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl leading-tight">
            Privacy Policy
          </h1>
          <div className="bg-white rounded-[var(--radius-lg)] overflow-hidden shadow-sm">
            <iframe
              src={companyInfo.privacyUrl}
              title="Privacy Policy"
              className="w-full border-0"
              style={{ minHeight: "70vh" }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
