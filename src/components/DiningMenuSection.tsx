import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { DINING_EXPERIENCES, DiningTabId } from '../data/ocafeData';
import { ResilientImage } from './ResilientImage';

interface DiningMenuSectionProps {
  onSelectMealForBooking: (mealPeriod: string) => void;
}

export function DiningMenuSection({ onSelectMealForBooking }: DiningMenuSectionProps) {
  const [activeTab, setActiveTab] = useState<DiningTabId>('buffet');

  const currentExperience =
    DINING_EXPERIENCES.find((exp) => exp.id === activeTab) ?? DINING_EXPERIENCES[0];

  return (
    <section
      id="dining"
      className="py-20 md:py-28 bg-[#F1EFEA] border-y border-[#E6E3DD] scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Section Header + Interactive Segmented Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#DDD9D0]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#9A7B4F] mb-3">
              Menus & Buffets
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#141413] leading-[1.12]">
              What’s on the table throughout the day.
            </h2>
          </div>

          {/* Interactive Filter Controls (clean segmented buttons, single-line) */}
          <div
            role="tablist"
            aria-label="Dining periods"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E7E4DC] rounded-sm self-start lg:self-end"
          >
            {DINING_EXPERIENCES.map((exp) => {
              const isSelected = exp.id === activeTab;
              return (
                <button
                  key={exp.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(exp.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xs transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#141413] text-[#F9F8F6]'
                      : 'text-[#2B2A28] hover:text-[#141413] hover:bg-[#F9F8F6]/60'
                  }`}
                >
                  {exp.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Dining Experience Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentExperience.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 items-stretch"
          >
            {/* Left Column: Curated Dish Ledger */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#6B6965] tabular-nums mb-2">
                  {currentExperience.schedule}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#141413] leading-snug mb-4">
                  {currentExperience.headline}
                </h3>
                <p className="text-[15px] text-[#2B2A28] leading-[1.68] max-w-[65ch] mb-8">
                  {currentExperience.summary}
                </p>

                {/* Clean Editorial Menu Rows (zero pills, hairline dividers) */}
                <div className="divide-y divide-[#DDD9D0] border-t border-b border-[#DDD9D0]">
                  {currentExperience.dishes.map((dish) => (
                    <div key={dish.name} className="py-5">
                      <div className="flex items-baseline justify-between gap-4 mb-1.5">
                        <h4 className="font-sans text-base font-semibold text-[#141413]">
                          {dish.name}
                        </h4>
                        {dish.price && (
                          <span className="text-sm font-medium text-[#141413] tabular-nums shrink-0">
                            {dish.price}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#4A4844] leading-relaxed mb-2">
                        {dish.description}
                      </p>
                      <p className="text-xs text-[#6B6965]">{dish.meta}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#6B6965] tabular-nums">
                  {currentExperience.pricingNote}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectMealForBooking(currentExperience.bookingPeriod)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1E3A2F] text-[#F9F8F6] text-sm font-medium rounded-sm hover:bg-[#162B23] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Book {currentExperience.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Full-height Paired Culinary Photography */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative overflow-hidden rounded-sm border border-[#E6E3DD] bg-[#E8E4DC] flex-1 min-h-[320px] lg:min-h-full">
                <ResilientImage
                  src={currentExperience.image}
                  alt={currentExperience.imageAlt}
                  caption={currentExperience.label}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-[#6B6965] mt-3">
                {currentExperience.label} · Prepared fresh daily at O Café, O by Tamara Coimbatore
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
