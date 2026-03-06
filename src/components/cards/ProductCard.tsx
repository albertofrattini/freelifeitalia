import Image from "next/image";
import Badge from "@/components/ui/Badge";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-[var(--radius-lg)] overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
      <div className="relative aspect-[4/5] overflow-hidden bg-primary-light">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading font-bold text-lg leading-snug">
            {product.name}
          </h3>
          <span className="text-xs font-mono text-muted shrink-0 mt-1">
            {product.code}
          </span>
        </div>
        <p className="text-sm text-muted leading-relaxed line-clamp-3">
          {product.description}
        </p>
        {product.claim && (
          <Badge variant="secondary">{product.claim}</Badge>
        )}
        {product.variants.length > 0 && (
          <div className="pt-2 border-t border-border">
            {product.variants.map((v, i) => (
              <p key={i} className="text-xs text-muted">
                <span className="font-medium text-foreground">{v.label}:</span>{" "}
                {v.weight}
              </p>
            ))}
          </div>
        )}
        {product.note && (
          <p className="text-xs text-muted italic">{product.note}</p>
        )}
      </div>
    </div>
  );
}
