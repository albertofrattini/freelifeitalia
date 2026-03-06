import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Inserisci il tuo nome completo"),
  phone: z.string().min(6, "Inserisci un numero di telefono valido"),
  email: z.string().email("Inserisci un indirizzo email valido"),
  message: z.string().min(10, "Il messaggio deve contenere almeno 10 caratteri"),
  privacy: z.literal(true, { message: "Devi accettare la privacy policy" }),
});

export type ContactFormData = z.infer<typeof contactSchema>;
