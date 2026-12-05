import React, { useState } from 'react';
import { ChevronRight, RotateCcw, ArrowRight } from 'lucide-react';

/**
 * Reusable brand showcase section with header and 3D 180-degree flip cards.
 */
export function BrandSection({
  id,
  sectionClassName = 'py-16 md:py-20',
  badgeIcon: BadgeIcon,
  badgeLabel,
  title,
  description,
  brands
}) {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleCard = (name) => {
    setFlippedCards((prev) => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const handleKeyDown = (e, name) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleCard(name);
    }
  };

  return (
    <section id={id} className={sectionClassName}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-500 text-xs font-bold uppercase tracking-wider mb-3">
            <BadgeIcon className="w-3.5 h-3.5" />
            <span>{badgeLabel}</span>
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-[var(--text-main)] tracking-tight">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] mt-3">
            {description}
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {brands.map((brand) => {
            const isFlipped = Boolean(flippedCards[brand.name]);

            return (
              <div
                key={brand.name}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={`${brand.name} – klicka för att vända kortet`}
                onClick={() => toggleCard(brand.name)}
                onKeyDown={(e) => handleKeyDown(e, brand.name)}
                className={`group cursor-pointer flip-perspective min-h-[215px] sm:min-h-[205px] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-xl ${
                  brand.isWide ? 'col-span-2 sm:col-span-3 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`flip-card-inner rounded-xl ${
                    isFlipped ? 'is-flipped' : 'group-hover:-translate-y-1'
                  }`}
                >
                  {/* Front Face */}
                  <div
                    className={`flip-card-face rounded-xl p-4 sm:p-5 flex flex-col items-center justify-between text-center card-panel group-hover:shadow-xl ${
                      brand.isAuthorised ? 'border-amber-500/30' : ''
                    } ${brand.isWide ? 'border-dashed border-amber-500/30' : ''} ${
                      isFlipped ? 'pointer-events-none' : ''
                    }`}
                  >
                    <div className="font-heading font-black text-lg sm:text-xl text-[var(--text-main)] tracking-wide my-3 group-hover:text-amber-500 transition">
                      {brand.name}
                    </div>

                    <div
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                        brand.isAuthorised
                          ? 'bg-amber-500/15 text-amber-500 border border-amber-500/30'
                          : 'bg-[var(--bg-darker)] text-[var(--text-subtle)] border border-[var(--border-glass)]'
                      }`}
                    >
                      {brand.badge}
                    </div>

                    <div className="mt-3 flex items-center gap-1 text-[11px] text-amber-500 font-semibold opacity-0 group-hover:opacity-100 transition duration-200">
                      <span>Läs mer</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Back Face */}
                  <div
                    className={`flip-card-face flip-card-back rounded-xl p-4 sm:p-5 flex flex-col items-center justify-between text-center card-panel border-amber-500/40 bg-gradient-to-br from-[var(--bg-card)] to-amber-500/[0.06] shadow-xl ${
                      brand.isWide ? 'border-dashed' : ''
                    } ${!isFlipped ? 'pointer-events-none' : ''}`}
                  >
                    <div className="font-heading font-bold text-xs sm:text-sm text-amber-500 tracking-tight">
                      {brand.title}
                    </div>

                    <p className="text-[11px] sm:text-xs text-[var(--text-muted)] leading-snug my-1">
                      {brand.desc}
                    </p>

                    <div className="w-full flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-glass)] text-[11px]">
                      <a
                        href="#inlamning"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-bold text-amber-500 hover:text-amber-400 transition"
                      >
                        <span>Föranmäl</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                      <span className="inline-flex items-center gap-1 text-[var(--text-subtle)] font-medium">
                        <RotateCcw className="w-3 h-3" />
                        <span>Vänd</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
