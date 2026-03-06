import Link from "next/link";
import Image from "next/image";
import Container from "./Container";
import { navLinks, socialLinks, companyInfo } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white/80">
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="https://www.freelifeitalia.it/_next/static/media/logo.44b7c2a8.png"
                alt="Free Life Italia"
                width={56}
                height={56}
                className="brightness-0 invert opacity-90"
              />
            </Link>
            <p className="text-lg font-heading font-bold text-white">
              Per tutti, prima di tutto.
            </p>
            <p className="text-sm leading-relaxed">
              Prodotti di pasticceria artigianale, naturalmente senza glutine e
              senza lattosio.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Navigazione
            </h3>
            <nav className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm hover:text-primary transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/privacy"
                className="text-sm hover:text-primary transition-colors w-fit"
              >
                Privacy Policy
              </Link>
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Contatti
            </h3>
            <address className="not-italic text-sm leading-relaxed space-y-1">
              <p className="font-semibold text-white">{companyInfo.name}</p>
              <p>{companyInfo.address}</p>
              <p>
                {companyInfo.city}, {companyInfo.zip}
              </p>
              <p>{companyInfo.country}</p>
            </address>
            <a
              href={`mailto:${companyInfo.email}`}
              className="inline-block text-sm text-primary hover:text-primary-dark transition-colors"
            >
              {companyInfo.email}
            </a>
            <div className="flex items-center gap-4 pt-2">
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-primary transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-primary transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center text-xs text-white/50">
          &copy; {new Date().getFullYear()} FreeLifeItalia. Tutti i diritti
          riservati.
        </div>
      </Container>
    </footer>
  );
}
