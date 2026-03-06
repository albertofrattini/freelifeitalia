"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Badge from "@/components/ui/Badge";

type CategoryCardProps = {
  name: string;
  tagline: string;
  image: string;
  href: string;
  index: number;
  seasonal?: boolean;
};

export default function CategoryCard({
  name,
  tagline,
  image,
  href,
  index,
  seasonal,
}: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={href} className="group block">
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-white shadow-sm hover:shadow-xl transition-shadow duration-300">
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            {seasonal && (
              <div className="absolute top-4 left-4">
                <Badge variant="accent">Stagionale</Badge>
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-white/70 text-sm font-medium mb-1">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="font-heading font-bold text-xl text-white mb-1">
                {name}
              </h3>
              <p className="text-white/80 text-sm">{tagline}</p>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
