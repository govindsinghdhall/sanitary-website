import Link from 'next/link';
import { ArrowRight, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="bg-background">
      <div className="container-wide flex min-h-[60vh] items-center justify-center py-20">
        <div className="mx-auto max-w-xl text-center">
          <p className="mb-2 font-serif text-7xl font-bold text-muted-foreground/30">404</p>
          <h1 className="mb-4 font-serif text-3xl font-bold sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mb-8 text-base leading-relaxed text-muted-foreground">
            The page you are looking for may have been moved or no longer exists. Let us help
            you find what you need.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary">
              <Home className="h-4 w-4" />
              Back to Home
            </Link>
            <Link href="/products" className="btn-outline">
              Browse Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
