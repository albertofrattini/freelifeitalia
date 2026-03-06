"use client";

import { motion } from "framer-motion";

type ValuePropCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
};

export default function ValuePropCard({
  icon,
  title,
  description,
  index,
}: ValuePropCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="text-center p-6 rounded-[var(--radius-lg)] bg-white shadow-sm"
    >
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-light text-primary mb-4">
        {icon}
      </div>
      <h3 className="font-heading font-bold text-lg mb-2">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{description}</p>
    </motion.div>
  );
}
