"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { contactSchema, type ContactFormData } from "@/lib/validation";
import { companyInfo } from "@/data/navigation";
import Button from "@/components/ui/Button";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async () => {
    // Simulate a short delay
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-secondary-light rounded-[var(--radius-lg)] p-8 text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary text-white mb-4">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3 className="font-heading font-bold text-xl mb-2">
            Messaggio inviato!
          </h3>
          <p className="text-muted">
            Grazie per averci contattato. Ti risponderemo il prima possibile
            all&apos;indirizzo email che ci hai indicato.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
          noValidate
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1.5">
              Nome Completo
            </label>
            <input
              id="name"
              type="text"
              {...register("name")}
              className="w-full rounded-[var(--radius-md)] border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="Mario Rossi"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-primary">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium mb-1.5">
              Telefono
            </label>
            <input
              id="phone"
              type="tel"
              {...register("phone")}
              className="w-full rounded-[var(--radius-md)] border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="+39 333 1234567"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-primary">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1.5">
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              className="w-full rounded-[var(--radius-md)] border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="mario@esempio.it"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-primary">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium mb-1.5"
            >
              Messaggio
            </label>
            <textarea
              id="message"
              rows={5}
              {...register("message")}
              className="w-full rounded-[var(--radius-md)] border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
              placeholder="Raccontaci come possiamo aiutarti..."
            />
            {errors.message && (
              <p className="mt-1 text-xs text-primary">
                {errors.message.message}
              </p>
            )}
          </div>

          <div className="flex items-start gap-3">
            <input
              id="privacy"
              type="checkbox"
              {...register("privacy")}
              className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary/20 accent-primary"
            />
            <label htmlFor="privacy" className="text-xs text-muted leading-relaxed">
              Ho letto e accetto la{" "}
              <a
                href={companyInfo.privacyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Privacy Policy
              </a>
            </label>
          </div>
          {errors.privacy && (
            <p className="text-xs text-primary">{errors.privacy.message}</p>
          )}

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Invio in corso..." : "Invia Messaggio"}
          </Button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
