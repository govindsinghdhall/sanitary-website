import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface ProductCardProps {
  title: string;
  description: string;
  image: string;
  href: string;
  ctaLabel?: string;
  alt?: string;
}

export function ProductCard({
  title,
  description,
  image,
  href,
  ctaLabel = 'Get Price',
  alt,
}: ProductCardProps) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-shadow hover:shadow-lg">
      <Link href={href} className="relative aspect-square overflow-hidden">
        <Image
          src={image}
          alt={alt || title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 font-serif text-lg font-bold">{title}</h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {description}
        </p>
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:text-muted-foreground"
        >
          {ctaLabel}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
