import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="border-b border-[#0b0b0d]/15 bg-[#f7f6f2] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-3xl border border-[#0b0b0d]/20 bg-white p-8 sm:p-12">
        <p className="font-mono-spec text-xs font-bold tracking-widest text-[#c8420e] uppercase">
          404 · Page Not Found
        </p>

        <h1
          id="not-found-heading"
          tabIndex={-1}
          className="font-display mt-3 text-4xl leading-[0.88] font-extrabold tracking-tight text-[#0b0b0d] uppercase sm:text-6xl"
        >
          That Page Isn&apos;t In The Chillers Universe.
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#2b2b33] sm:text-lg">
          The page address you visited does not exist or may have moved. Head back to the Chillers
          Punch homepage or explore the full 440 ml spirit cooler and zero-alcohol lineup.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            to="/"
            className="inline-flex min-h-[48px] items-center gap-2 bg-[#0b0b0d] px-6 py-3 text-sm font-bold text-white uppercase transition-colors hover:bg-[#e8561a] hover:text-[#0b0b0d]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Homepage
          </Link>

          <Link
            to="/products"
            className="inline-flex min-h-[48px] items-center gap-2 border border-[#0b0b0d]/30 bg-white px-6 py-3 text-sm font-bold text-[#0b0b0d] uppercase transition-colors hover:bg-[#f7f6f2]"
          >
            Browse Product Catalogue
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};
