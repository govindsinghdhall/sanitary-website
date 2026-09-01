'use client';

import Link from 'next/link';
import { ArrowRight, RefreshCw } from 'lucide-react';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="bg-background">
      <div className="container-wide flex min-h-[60vh] items-center justify-center py-20">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="mb-4 font-serif text-3xl font-bold sm:text-4xl">
            Something Went Wrong
          </h1>
          <p className="mb-8 text-base leading-relaxed text-muted-foreground">
            An unexpected error occurred. Please try again, or return to the homepage.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => reset()} className="btn-primary">
              <RefreshCw className="h-4 w-4" />
              Try Again
            </button>
            <Link href="/" className="btn-outline">
              Back to Home
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
