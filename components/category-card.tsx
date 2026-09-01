import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  title: string;
  description: string;
  image: string;
  href: string;
  alt?: string;
}

export function CategoryCard({ title, description, image, href, alt }: CategoryCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-sm border border-border bg-card">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={alt || title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="mb-1 font-serif text-xl font-bold text-white">{title}</h3>
        <p className="mb-3 text-sm text-white/80 line-clamp-2">{description}</p>
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:text-white/80"
        >
          Explore
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
