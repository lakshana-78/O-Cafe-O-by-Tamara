/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { BUSINESS_INFO, MEDIA, SISTER_VENUES } from './data/ocafeData';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { DiningMenuSection } from './components/DiningMenuSection';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { ProjectDossierView } from './components/ProjectDossierView';

export default function App() {
  const [selectedMealPeriod, setSelectedMealPeriod] = useState(
    'Dinner Buffet (7:00 PM – 10:30 PM)'
  );
  const [showDossier, setShowDossier] = useState(false);

  const scrollToReservations = (mealPeriod?: string) => {
    if (mealPeriod) {
      setSelectedMealPeriod(mealPeriod);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (showDossier) {
    return <ProjectDossierView onClose={() => setShowDossier(false)} />;
  }

  return (
    <div id="top" className="min-h-screen bg-[#F9F8F6] text-[#141413]">
      <Navbar onReserveClick={() => scrollToReservations()} />

      <main>
        {/* Full-Bleed Editorial Hero */}
        <section className="relative min-h-[88vh] flex items-end overflow-hidden bg-[#141413]">
          <div className="absolute inset-0">
            <ResilientImage
              src={MEDIA.heroDining}
              alt="Sunlit all-day dining hall at O Café inside O by Tamara, Coimbatore"
              caption="O Café — O by Tamara, Coimbatore"
              loading="eager"
              className="w-full h-full object-cover"
            />
            {/* Measured gradient scrim ensuring >4.5:1 text contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141413]/85 via-[#141413]/40 to-[#141413]/30"
            />
          </div>

          <div className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-8 pt-32 pb-16 md:pb-20">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl text-[#F9F8F6]"
            >
              {/* Clean unboxed metadata line (zero pills) */}
              <p className="text-xs sm:text-sm tracking-[0.06em] text-[#EAE6DE] mb-4 tabular-nums">
                {BUSINESS_INFO.hotel}
                <span aria-hidden="true" className="mx-2.5 text-[#9A7B4F]">
                  ·
                </span>
                Kamarajar Road, Coimbatore
                <span aria-hidden="true" className="mx-2.5 text-[#9A7B4F]">
                  ·
                </span>
                Daily {BUSINESS_INFO.allDayHours}
              </p>

              <h1 className="font-serif text-[clamp(2.5rem,5.4vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.01em] text-[#F9F8F6] mb-6">
                All-day dining in the heart of Coimbatore.
              </h1>

              <p className="text-[15px] sm:text-base text-[#E5E1D9] leading-[1.68] max-w-[56ch] mb-9">
                Located inside O by Tamara on Kamarajar Road—known around town for fresh Kongunadu specialties, generous 65+ dish buffets, live counters, and relaxed Sunday family brunches.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => scrollToReservations()}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#F9F8F6] text-[#141413] text-sm font-medium rounded-sm hover:bg-[#EAE6DE] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Reserve a Table</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#dining"
                  className="nav-link-underline text-sm font-medium text-[#F9F8F6] py-2 whitespace-nowrap shrink-0"
                >
                  Explore Daily Menus
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Full-Width Essential Details Architectural Strip */}
        <section
          aria-label="Essential Dining Information"
          className="bg-[#FFFFFF] border-b border-[#E6E3DD]"
        >
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E6E3DD]">
              <div className="py-6 sm:pr-6 lg:px-6 lg:first:pl-0">
                <p className="text-xs text-[#6B6965] mb-1">All-Day Dining</p>
                <p className="text-sm font-semibold text-[#141413] tabular-nums">
                  {BUSINESS_INFO.allDayHours}
                </p>
                <p className="text-xs text-[#6B6965] mt-0.5">Breakfast, Lunch & Dinner Daily</p>
              </div>

              <div className="py-6 sm:pl-6 lg:px-6">
                <p className="text-xs text-[#6B6965] mb-1">Signature Buffets</p>
                <p className="text-sm font-semibold text-[#141413] tabular-nums">
                  {BUSINESS_INFO.buffetBasePrice}
                </p>
                <p className="text-xs text-[#6B6965] mt-0.5">65+ Veg & Non-Veg Selections</p>
              </div>

              <div className="py-6 sm:pr-6 lg:px-6 sm:border-t lg:border-t-0 border-[#E6E3DD]">
                <p className="text-xs text-[#6B6965] mb-1">Sunday Brunch</p>
                <p className="text-sm font-semibold text-[#141413] tabular-nums">
                  {BUSINESS_INFO.sundayBrunchHours}
                </p>
                <p className="text-xs text-[#6B6965] mt-0.5">Live Grills & Family Activities</p>
              </div>

              <div className="py-6 sm:pl-6 lg:px-6 lg:last:pr-0 sm:border-t lg:border-t-0 border-[#E6E3DD]">
                <p className="text-xs text-[#6B6965] mb-1">Direct Reservations</p>
                <p className="text-sm font-semibold text-[#141413] tabular-nums">
                  <a
                    href={`tel:${BUSINESS_INFO.phonePrimary.replace(/\s/g, '')}`}
                    className="hover:text-[#1E3A2F] transition-colors"
                  >
                    {BUSINESS_INFO.phonePrimary}
                  </a>
                </p>
                <p className="text-xs text-[#6B6965] mt-0.5">Kamarajar Road, Uppilipalayam</p>
              </div>
            </div>
          </div>
        </section>

        {/* 01. About & Culinary Philosophy (Asymmetric 2-Column Split with items-stretch) */}
        <section id="about" className="py-20 md:py-28 bg-[#F9F8F6] scroll-mt-20">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-[#9A7B4F] mb-3">
                    Our Story
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#141413] leading-[1.12] mb-6">
                    Local Coimbatore flavors alongside global favorites.
                  </h2>
                  <p className="text-[15px] text-[#2B2A28] leading-[1.7] mb-5">
                    Set on the ground floor of O by Tamara on Kamarajar Road, O Café is built for the pace of Coimbatore—bright and sunlit for early-morning filter kaapi and dosas, then warm and relaxed when families and colleagues gather for dinner.
                  </p>
                  <p className="text-[15px] text-[#2B2A28] leading-[1.7] mb-10">
                    The kitchen stays faithful to regional South Indian tastes—fresh chutneys, Kongunadu pepper dishes, and generous vegetarian options—while keeping North Indian tandoors, live pasta counters, and fresh bakery desserts within easy reach.
                  </p>
                </div>

                {/* Grounded Quantitative Proof Strip */}
                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#E6E3DD]">
                  <div>
                    <p className="font-serif text-3xl sm:text-4xl font-medium text-[#141413] tabular-nums">
                      65+
                    </p>
                    <p className="text-xs text-[#6B6965] mt-1">
                      Rotating buffet & live counter dishes
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl sm:text-4xl font-medium text-[#141413] tabular-nums">
                      4.7
                    </p>
                    <p className="text-xs text-[#6B6965] mt-1">
                      Average guest rating across dining guides
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl sm:text-4xl font-medium text-[#141413] tabular-nums">
                      16 hrs
                    </p>
                    <p className="text-xs text-[#6B6965] mt-1">
                      Continuous daily kitchen service
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 flex flex-col"
              >
                <div className="relative overflow-hidden rounded-sm border border-[#E6E3DD] bg-[#EAE6DE] flex-1 min-h-[360px] lg:min-h-full">
                  <ResilientImage
                    src={MEDIA.kongunaduSpread}
                    alt="Kongunadu pepper chicken, crisp ghee roast dosa, chutneys, and brass filter coffee at O Café"
                    caption="Regional Craft at O Café"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-[#6B6965] mt-3">
                  Heirloom Kongunadu breakfast and regional classics served on travertine and stoneware.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 02. Interactive Dining & Menus Section */}
        <DiningMenuSection
          onSelectMealForBooking={(period) => scrollToReservations(period)}
        />

        {/* 03. Signature Sunday Brunch & O by Tamara Dining Spaces (Dark Charcoal Contrast Band) */}
        <section
          id="brunch"
          className="py-20 md:py-28 bg-[#141413] text-[#F9F8F6] scroll-mt-20"
        >
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
              <div className="lg:col-span-7 flex flex-col">
                <div className="relative overflow-hidden rounded-sm border border-[#2B2A28] bg-[#1D1C1A] flex-1 min-h-[300px] lg:min-h-full">
                  <ResilientImage
                    src={MEDIA.sundayBrunch}
                    alt="O Café Sunday Brunch artisanal patisserie and South Indian payasam console"
                    caption="Sunday Brunch at O Café"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-[#C5A472] mb-3">
                    Sunday Brunch
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#F9F8F6] leading-[1.12] mb-5">
                    A relaxed Sunday afternoon for the whole family.
                  </h2>
                  <p className="text-[15px] text-[#D8D4CC] leading-[1.7] tracking-[0.01em] mb-6">
                    Every Sunday from 12:30 PM to 3:30 PM, O Café lays out its widest spread of the week—live grill and chaat stations, global mains, and a packed dessert counter—while kids enjoy live magic shows and face painting nearby.
                  </p>

                  <dl className="divide-y divide-[#2B2A28] border-y border-[#2B2A28] text-sm mb-8">
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="text-[#A8A49C]">Timing</dt>
                      <dd className="text-[#F9F8F6] font-medium tabular-nums">
                        Sundays · 12:30 PM – 3:30 PM
                      </dd>
                    </div>
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="text-[#A8A49C]">Tariff</dt>
                      <dd className="text-[#F9F8F6] font-medium tabular-nums">
                        ₹1,699 + taxes per adult
                      </dd>
                    </div>
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="text-[#A8A49C]">Family Highlights</dt>
                      <dd className="text-[#F9F8F6] text-right">
                        Live counters, magic show & kids’ table
                      </dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      scrollToReservations('Sunday Brunch (12:30 PM – 3:30 PM)')
                    }
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#F9F8F6] text-[#141413] text-sm font-medium rounded-sm hover:bg-[#E5E1D9] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Reserve Sunday Brunch</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Companion Dining Venues at O by Tamara, Coimbatore */}
            <div className="mt-16 pt-12 border-t border-[#2B2A28] grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-4">
                <p className="text-xs text-[#A8A49C] mb-1.5">Also at O by Tamara, Coimbatore</p>
                <h3 className="font-serif text-2xl font-medium text-[#F9F8F6]">
                  Continue your evening across the property
                </h3>
              </div>
              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                {SISTER_VENUES.map((venue) => (
                  <div key={venue.name} className="pt-4 border-t border-[#2B2A28]">
                    <p className="text-base font-semibold text-[#F9F8F6]">{venue.name}</p>
                    <p className="text-xs text-[#C5A472] mt-0.5 mb-2">{venue.role}</p>
                    <p className="text-sm text-[#C8C4BC] leading-relaxed">{venue.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04. Atmosphere Gallery & Guest Voices */}
        <GallerySection />

        {/* 05. Reservations & Verified Location */}
        <ReservationSection selectedMealPeriod={selectedMealPeriod} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#141413] text-[#D8D4CC] border-t border-[#2B2A28]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#2B2A28]">
            <div className="md:col-span-5">
              <p className="font-serif text-3xl font-medium text-[#F9F8F6] mb-3">
                O Café
              </p>
              <p className="text-sm text-[#A8A49C] leading-relaxed max-w-sm">
                All-day multi-cuisine dining at {BUSINESS_INFO.hotel}. Part of {BUSINESS_INFO.group}.
              </p>
              <a
                href={BUSINESS_INFO.officialListingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#C5A472] mt-4 hover:underline"
              >
                <span>Official O by Tamara Listing</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs text-[#A8A49C] mb-3">Explore</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#about" className="hover:text-[#F9F8F6] transition-colors">
                    About O Café
                  </a>
                </li>
                <li>
                  <a href="#dining" className="hover:text-[#F9F8F6] transition-colors">
                    Menus & Buffets
                  </a>
                </li>
                <li>
                  <a href="#brunch" className="hover:text-[#F9F8F6] transition-colors">
                    Sunday Brunch
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#F9F8F6] transition-colors">
                    Atmosphere Gallery
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#F9F8F6] transition-colors">
                    Reservations & Map
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs text-[#A8A49C] mb-3">Visit & Contact</p>
              <p className="text-sm text-[#D8D4CC] leading-relaxed">
                483, Lion’s Stop, Kamarajar Road, Uppilipalayam PO, Coimbatore, Tamil Nadu – 641015
              </p>
              <p className="text-sm text-[#F9F8F6] tabular-nums mt-3">
                {BUSINESS_INFO.phonePrimary} · {BUSINESS_INFO.emailPrimary}
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8E8B85]">
            <p>
              © {new Date().getFullYear()} O Café — O by Tamara, Coimbatore. Showcase website crafted for academic web development submission.
            </p>
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'instant' });
                setShowDossier(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F9F8F6] border border-[#383632] rounded-sm hover:border-[#9A7B4F] hover:text-[#F9F8F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <FileText className="w-3.5 h-3.5 text-[#C5A472]" />
              <span>Open Submission Summary & PDF Dossier</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
