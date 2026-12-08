import { useEffect, useState } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { BUSINESS_INFO, DESIGN_SPEC, GALLERY_PHOTOS, MEDIA } from '../data/ocafeData';
import { ResilientImage } from './ResilientImage';

interface ProjectDossierViewProps {
  onClose: () => void;
}

interface SubmissionMeta {
  rollNo: string;
  studentName: string;
  liveUrl: string;
  githubUrl: string;
}

const STORAGE_KEY = 'ocafe_wd_submission_meta_v2';

const DEFAULT_META: SubmissionMeta = {
  rollNo: '25129999',
  studentName: 'Lakshana',
  liveUrl: 'https://lakshana-78.github.io/O-Cafe-O-by-Tamara/',
  githubUrl: 'https://github.com/lakshana-78/O-Cafe-O-by-Tamara',
};

export function ProjectDossierView({ onClose }: ProjectDossierViewProps) {
  const [meta, setMeta] = useState<SubmissionMeta>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_META, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_META;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(meta));
    } catch {
      // Ignore storage errors
    }
  }, [meta]);

  const sanitizedRoll = meta.rollNo.trim().replace(/\s+/g, '') || 'RollNo';
  const targetFileName = `${sanitizedRoll}_WD_FinalProject`;

  const handlePrintPdf = () => {
    const previousTitle = document.title;
    document.title = targetFileName;
    window.print();
    setTimeout(() => {
      document.title = previousTitle;
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#ECE9E2] text-[#141413]">
      {/* Interactive Toolbar — Hidden automatically when printing to PDF */}
      <div className="sticky top-0 z-40 bg-[#141413] text-[#F9F8F6] border-b border-[#2B2A28] no-print">
        <div className="max-w-[1120px] mx-auto px-5 py-4 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-[#2B2A28] text-[#F9F8F6] rounded-sm hover:bg-[#3A3835] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Live Website</span>
              </button>
              <div>
                <p className="text-sm font-medium">
                  Final Project Submission Dossier
                </p>
                <p className="text-xs text-[#A8A49C] tabular-nums">
                  Suggested PDF filename: {targetFileName}.pdf
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium bg-[#F9F8F6] text-[#141413] rounded-sm hover:bg-[#E6E3DD] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
          </div>

          {/* Editable Student & Repository Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-[#2B2A28]">
            <label className="block">
              <span className="block text-[11px] text-[#A8A49C] mb-1">Roll Number</span>
              <input
                type="text"
                value={meta.rollNo}
                onChange={(e) => setMeta((prev) => ({ ...prev, rollNo: e.target.value }))}
                className="w-full px-3 py-1.5 text-xs bg-[#1E1D1B] border border-[#383632] rounded-sm text-[#F9F8F6] tabular-nums focus:border-[#9A7B4F]"
              />
            </label>
            <label className="block">
              <span className="block text-[11px] text-[#A8A49C] mb-1">Student Name</span>
              <input
                type="text"
                value={meta.studentName}
                onChange={(e) => setMeta((prev) => ({ ...prev, studentName: e.target.value }))}
                className="w-full px-3 py-1.5 text-xs bg-[#1E1D1B] border border-[#383632] rounded-sm text-[#F9F8F6] focus:border-[#9A7B4F]"
              />
            </label>
            <label className="block">
              <span className="block text-[11px] text-[#A8A49C] mb-1">Live Website URL (GitHub Pages)</span>
              <input
                type="url"
                value={meta.liveUrl}
                onChange={(e) => setMeta((prev) => ({ ...prev, liveUrl: e.target.value }))}
                className="w-full px-3 py-1.5 text-xs bg-[#1E1D1B] border border-[#383632] rounded-sm text-[#F9F8F6] focus:border-[#9A7B4F]"
              />
            </label>
            <label className="block">
              <span className="block text-[11px] text-[#A8A49C] mb-1">GitHub Repository URL</span>
              <input
                type="url"
                value={meta.githubUrl}
                onChange={(e) => setMeta((prev) => ({ ...prev, githubUrl: e.target.value }))}
                className="w-full px-3 py-1.5 text-xs bg-[#1E1D1B] border border-[#383632] rounded-sm text-[#F9F8F6] focus:border-[#9A7B4F]"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Printable A4 Monograph Document */}
      <main className="max-w-[920px] mx-auto my-8 px-4 sm:px-6 print-surface-clean">
        <article className="bg-[#FFFFFF] border border-[#DDD9D0] shadow-sm px-8 py-12 sm:px-14 sm:py-16 print-surface-clean">
          {/* Document Masthead */}
          <header className="pb-10 border-b-2 border-[#141413]">
            <div className="flex flex-wrap items-baseline justify-between gap-4 text-xs text-[#6B6965] mb-6">
              <span>Web Development Final Project · Summary Document & Technical Blueprint</span>
              <span className="tabular-nums">File Reference: {targetFileName}.pdf</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#141413] leading-[1.08] mb-4">
              O Café — O by Tamara, Coimbatore
            </h1>
            <p className="text-base text-[#4A4844] leading-relaxed max-w-2xl">
              A responsive hospitality website, architectural design system, and direct reservation experience crafted for Coimbatore’s contemporary all-day dining destination on Kamarajar Road.
            </p>

            {/* Unified Submission Metadata & Required Links Block */}
            <div className="mt-8 pt-6 border-t border-[#E6E3DD] grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm">
              <div>
                <p className="text-xs text-[#6B6965]">Selected Local Business</p>
                <p className="font-medium text-[#141413] mt-0.5">
                  {BUSINESS_INFO.name} at {BUSINESS_INFO.hotel}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6B6965]">Prepared By</p>
                <p className="font-medium text-[#141413] mt-0.5 tabular-nums">
                  {meta.studentName} · Roll No: {meta.rollNo}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6B6965]">Live Website Link (GitHub Pages)</p>
                <a
                  href={meta.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1E3A2F] underline underline-offset-4 break-all mt-0.5 inline-block"
                >
                  {meta.liveUrl}
                </a>
              </div>
              <div>
                <p className="text-xs text-[#6B6965]">Source Code Repository (GitHub)</p>
                <a
                  href={meta.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1E3A2F] underline underline-offset-4 break-all mt-0.5 inline-block"
                >
                  {meta.githubUrl}
                </a>
              </div>
            </div>
          </header>

          {/* Hero Visual Plate */}
          <figure className="my-10 print-avoid-break">
            <div className="aspect-[16/9] overflow-hidden rounded-sm border border-[#E6E3DD] bg-[#F1EFEA]">
              <ResilientImage
                src={MEDIA.heroDining}
                alt="O Café architectural dining hall"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 flex justify-between text-xs text-[#6B6965]">
              <span>Figure 01. Primary Hero Frame — Sunlit All-Day Dining Room Aesthetic</span>
              <span className="tabular-nums">16:9 Architectural Crop</span>
            </figcaption>
          </figure>

          {/* 01. Business Brief & Stakeholder Discovery */}
          <section className="py-8 border-t border-[#E6E3DD] print-avoid-break">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9A7B4F] mb-2">
              01. Business Profile & Stakeholder Needs
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#141413] mb-4">
              Understanding O Café at O by Tamara, Coimbatore
            </h2>
            <p className="text-sm text-[#2B2A28] leading-[1.7] mb-5">
              Situated inside O by Tamara along the Kamarajar Road corridor in Uppilipalayam, Coimbatore (Tamil Nadu – 641015), <strong>O Café</strong> operates as the flagship 7:00 AM – 11:00 PM all-day dining restaurant of the 141-key property by Tamara Leisure Experiences. It is recognized across Coimbatore for its 65+ item multi-cuisine vegetarian and non-vegetarian buffets (₹1,699 + taxes), live Kongunadu and continental cooking counters, and its family-centered Sunday Brunch (12:30 PM – 3:30 PM) featuring live grills, patisserie displays, and children’s magic and face-painting sessions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="p-5 bg-[#F9F8F6] border border-[#E6E3DD] rounded-sm">
                <h3 className="font-sans text-sm font-semibold text-[#141413] mb-2">
                  Website Goals & Purpose
                </h3>
                <ul className="space-y-2 text-xs text-[#2B2A28] leading-relaxed list-disc pl-4">
                  <li>Present O Café as a standalone dining destination for Coimbatore locals, not only resident hotel guests.</li>
                  <li>Surface daily timings, buffet spreads, à la carte dishes, and Sunday Brunch details without forcing visitors through multi-page hotel menus.</li>
                  <li>Capture validated table reservation requests directly while displaying immediate direct-dial numbers (+91 422 693 0000) and Google Maps directions.</li>
                  <li>Preserve visual restraint by using a refined typographic wordmark rather than inventing an unauthorized brand logo.</li>
                </ul>
              </div>

              <div className="p-5 bg-[#F9F8F6] border border-[#E6E3DD] rounded-sm">
                <h3 className="font-sans text-sm font-semibold text-[#141413] mb-2">
                  Target Audience & Key Features
                </h3>
                <ul className="space-y-2 text-xs text-[#2B2A28] leading-relaxed list-disc pl-4">
                  <li><strong>Coimbatore Families & Celebrants:</strong> Booking Sunday Brunch, anniversaries, and multi-generational dinners with both vegetarian and non-vegetarian spreads.</li>
                  <li><strong>Corporate & Airport-Corridor Diners:</strong> Business hosts in Peelamedu and Avinashi Road seeking quiet weekday lunches and dependable service.</li>
                  <li><strong>Delivered Features:</strong> Scroll-responsive navigation, segmented 4-period interactive menu viewer, keyboard-accessible photo lightbox, client-validated reservation form with booking reference receipt, and mobile-first layout.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 02. Design Specification & Blueprint */}
          <section className="py-8 border-t border-[#E6E3DD] print-break-before">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9A7B4F] mb-2">
              02. Visual System & Design Blueprint
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#141413] mb-4">
              Layout, Color Palette, Typography & Motion Specification
            </h2>
            <p className="text-sm text-[#2B2A28] leading-[1.7] mb-6">
              Following a strict 60–30–10 architectural neutral strategy inspired by Tamara Leisure Experiences’ sustainable hospitality ethos, the interface pairs crisp alabaster surfaces with deep forest cypress accents and hairline borders—eliminating heavy drop shadows, neon gradients, and cluttered badge clusters.
            </p>

            {/* Color Palette Swatch Grid */}
            <h3 className="font-sans text-sm font-semibold text-[#141413] mb-3">
              Color System (Exact Hex Values)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 print-avoid-break">
              {DESIGN_SPEC.palette.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="border border-[#E6E3DD] rounded-sm overflow-hidden bg-[#FFFFFF]"
                >
                  <div
                    className="h-12 w-full border-b border-[#E6E3DD]"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="p-2.5">
                    <p className="text-xs font-semibold text-[#141413]">{swatch.name}</p>
                    <p className="text-[11px] font-medium text-[#1E3A2F] tabular-nums">
                      {swatch.hex}
                    </p>
                    <p className="text-[10px] text-[#6B6965] mt-1 leading-snug">
                      {swatch.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Typography Table */}
            <h3 className="font-sans text-sm font-semibold text-[#141413] mb-3">
              Typography Hierarchy (Google Fonts)
            </h3>
            <div className="overflow-x-auto border border-[#E6E3DD] rounded-sm mb-8 print-avoid-break">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-[#F9F8F6] border-b border-[#E6E3DD] text-[#6B6965]">
                  <tr>
                    <th className="py-2.5 px-3 font-medium">Role</th>
                    <th className="py-2.5 px-3 font-medium">Font Family</th>
                    <th className="py-2.5 px-3 font-medium">Weights</th>
                    <th className="py-2.5 px-3 font-medium">Scale & Leading</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E3DD]">
                  {DESIGN_SPEC.typography.map((row) => (
                    <tr key={row.role}>
                      <td className="py-2.5 px-3 font-medium text-[#141413]">{row.role}</td>
                      <td className="py-2.5 px-3 text-[#2B2A28]">{row.family}</td>
                      <td className="py-2.5 px-3 text-[#4A4844] tabular-nums">{row.weights}</td>
                      <td className="py-2.5 px-3 text-[#4A4844] tabular-nums">
                        {row.scale} · {row.lineHeight}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Motion & Responsive Rules */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print-avoid-break">
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#141413] mb-2.5">
                  Animations & Interaction Transitions
                </h3>
                <ul className="divide-y divide-[#E6E3DD] border-t border-b border-[#E6E3DD] text-xs">
                  {DESIGN_SPEC.animations.map((anim) => (
                    <li key={anim.interaction} className="py-2.5">
                      <span className="font-semibold text-[#141413] block">
                        {anim.interaction}
                      </span>
                      <span className="text-[#4A4844]">{anim.spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#141413] mb-2.5">
                  Responsive Behavior & Breakpoints
                </h3>
                <ul className="divide-y divide-[#E6E3DD] border-t border-b border-[#E6E3DD] text-xs">
                  {DESIGN_SPEC.breakpoints.map((bp) => (
                    <li key={bp.breakpoint} className="py-2.5">
                      <span className="font-semibold text-[#141413] block tabular-nums">
                        {bp.breakpoint}
                      </span>
                      <span className="text-[#4A4844]">{bp.behavior}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 03. Architectural Wireframe Sketch */}
          <section className="py-8 border-t border-[#E6E3DD] print-break-before print-avoid-break">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9A7B4F] mb-2">
              03. Structural Wireframe
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#141413] mb-3">
              Desktop (1440px) & Mobile (390px) Information Architecture
            </h2>
            <p className="text-sm text-[#2B2A28] leading-relaxed mb-6">
              Every section follows a deliberate narrative cadence—from immediate visual atmosphere and essential dining facts to interactive menu exploration, Sunday Brunch proof, gallery inspection, and validated table booking.
            </p>

            {/* Clean Architectural SVG Wireframe */}
            <div className="p-6 bg-[#F9F8F6] border border-[#E6E3DD] rounded-sm">
              <svg
                viewBox="0 0 820 430"
                className="w-full h-auto"
                role="img"
                aria-label="Desktop and Mobile Wireframe Diagram for O Café Website"
              >
                {/* Desktop Frame */}
                <text x="16" y="20" fontSize="11" fill="#6B6965" fontFamily="Plus Jakarta Sans, sans-serif">
                  DESKTOP LAYOUT (1440px Baseline · Max Container 1240px)
                </text>
                <rect x="16" y="30" width="540" height="384" fill="#FFFFFF" stroke="#141413" strokeWidth="1.2" rx="2" />

                {/* Top Bar */}
                <rect x="16" y="30" width="540" height="28" fill="#F1EFEA" stroke="#141413" strokeWidth="0.8" />
                <text x="30" y="48" fontSize="10" fontWeight="600" fill="#141413" fontFamily="Cormorant Garamond, serif">O Café</text>
                <text x="195" y="47" fontSize="8.5" fill="#4A4844" fontFamily="Plus Jakarta Sans, sans-serif">About · Dining · Brunch · Gallery · Contact</text>
                <rect x="476" y="37" width="68" height="14" fill="#1E3A2F" rx="1" />
                <text x="486" y="47" fontSize="7.5" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, sans-serif">Reserve Table</text>

                {/* Hero */}
                <rect x="28" y="66" width="516" height="74" fill="#E9E5DD" stroke="#BDB8AE" strokeWidth="0.8" />
                <text x="42" y="92" fontSize="8" fill="#6B6965" fontFamily="Plus Jakarta Sans, sans-serif">FULL-BLEED HERO PHOTO + MEASURED SCRIM</text>
                <text x="42" y="108" fontSize="13" fontWeight="600" fill="#141413" fontFamily="Cormorant Garamond, serif">All-Day Dining, Rooted in Coimbatore.</text>
                <rect x="42" y="116" width="76" height="14" fill="#1E3A2F" rx="1" />
                <text x="50" y="126" fontSize="7.5" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, sans-serif">Reserve a Table</text>

                {/* 4-Col Essential Info Bar */}
                <rect x="28" y="146" width="516" height="26" fill="#FFFFFF" stroke="#D5D0C7" strokeWidth="0.8" />
                <line x1="157" y1="146" x2="157" y2="172" stroke="#D5D0C7" strokeWidth="0.8" />
                <line x1="286" y1="146" x2="286" y2="172" stroke="#D5D0C7" strokeWidth="0.8" />
                <line x1="415" y1="146" x2="415" y2="172" stroke="#D5D0C7" strokeWidth="0.8" />
                <text x="40" y="162" fontSize="7.5" fill="#2B2A28" fontFamily="Plus Jakarta Sans, sans-serif">01. Hours (7AM–11PM)</text>
                <text x="168" y="162" fontSize="7.5" fill="#2B2A28" fontFamily="Plus Jakarta Sans, sans-serif">02. Sunday Brunch</text>
                <text x="298" y="162" fontSize="7.5" fill="#2B2A28" fontFamily="Plus Jakarta Sans, sans-serif">03. 65+ Buffet</text>
                <text x="427" y="162" fontSize="7.5" fill="#2B2A28" fontFamily="Plus Jakarta Sans, sans-serif">04. Direct Phone</text>

                {/* About Asymmetric Split */}
                <rect x="28" y="180" width="290" height="48" fill="#F9F8F6" stroke="#D5D0C7" strokeWidth="0.8" />
                <text x="38" y="198" fontSize="8.5" fontWeight="600" fill="#141413" fontFamily="Plus Jakarta Sans, sans-serif">About & Culinary Philosophy</text>
                <text x="38" y="213" fontSize="7.5" fill="#6B6965" fontFamily="Plus Jakarta Sans, sans-serif">Story + 4.7 Rating + 141-Key Tamara Context</text>
                <rect x="326" y="180" width="218" height="48" fill="#E9E5DD" stroke="#BDB8AE" strokeWidth="0.8" />
                <text x="380" y="207" fontSize="8" fill="#6B6965" fontFamily="Plus Jakarta Sans, sans-serif">Kongunadu Photo (4:3)</text>

                {/* Interactive Menu Section */}
                <rect x="28" y="236" width="516" height="58" fill="#F1EFEA" stroke="#D5D0C7" strokeWidth="0.8" />
                <text x="38" y="252" fontSize="8.5" fontWeight="600" fill="#141413" fontFamily="Plus Jakarta Sans, sans-serif">Interactive Menus [ Breakfast | Buffet | À La Carte | Sunday Brunch ]</text>
                <rect x="38" y="260" width="290" height="26" fill="#FFFFFF" stroke="#D5D0C7" strokeWidth="0.6" />
                <text x="46" y="276" fontSize="7.5" fill="#6B6965" fontFamily="Plus Jakarta Sans, sans-serif">Dish Ledger + Tabular Pricing + Direct Booking Action</text>
                <rect x="336" y="260" width="198" height="26" fill="#E3DFD6" stroke="#BDB8AE" strokeWidth="0.6" />
                <text x="392" y="276" fontSize="7.5" fill="#6B6965" fontFamily="Plus Jakarta Sans, sans-serif">Paired Photo</text>

                {/* Dark Sunday Brunch Band + Gallery */}
                <rect x="28" y="302" width="252" height="44" fill="#141413" />
                <text x="38" y="320" fontSize="8" fontWeight="600" fill="#F9F8F6" fontFamily="Plus Jakarta Sans, sans-serif">Sunday Brunch Contrast Band</text>
                <text x="38" y="334" fontSize="7" fill="#C8C4BC" fontFamily="Plus Jakarta Sans, sans-serif">Patisserie · Live Grills · Sister Venues</text>

                <rect x="288" y="302" width="256" height="44" fill="#F9F8F6" stroke="#D5D0C7" strokeWidth="0.8" />
                <text x="298" y="320" fontSize="8" fontWeight="600" fill="#141413" fontFamily="Plus Jakarta Sans, sans-serif">Asymmetric Gallery + Lightbox</text>
                <text x="298" y="334" fontSize="7" fill="#6B6965" fontFamily="Plus Jakarta Sans, sans-serif">5 Editorial Frames + Guest Voices</text>

                {/* Reservations & Footer */}
                <rect x="28" y="354" width="516" height="32" fill="#FFFFFF" stroke="#1E3A2F" strokeWidth="0.8" />
                <text x="38" y="373" fontSize="8" fontWeight="600" fill="#1E3A2F" fontFamily="Plus Jakarta Sans, sans-serif">Reservations Desk: Verified Address & Maps (Left) + Validated Table Request Form (Right)</text>
                <rect x="16" y="392" width="540" height="22" fill="#141413" />
                <text x="30" y="406" fontSize="7.5" fill="#C8C4BC" fontFamily="Plus Jakarta Sans, sans-serif">Quiet Footer · O Café · Navigation Mirror · Academic PDF Dossier Link</text>

                {/* Mobile Frame */}
                <text x="594" y="20" fontSize="11" fill="#6B6965" fontFamily="Plus Jakarta Sans, sans-serif">
                  MOBILE (390px)
                </text>
                <rect x="594" y="30" width="206" height="384" fill="#FFFFFF" stroke="#141413" strokeWidth="1.2" rx="6" />
                <rect x="602" y="40" width="190" height="24" fill="#F1EFEA" stroke="#D5D0C7" strokeWidth="0.8" />
                <text x="612" y="55" fontSize="9.5" fontWeight="600" fill="#141413" fontFamily="Cormorant Garamond, serif">O Café</text>
                <text x="748" y="55" fontSize="8" fill="#141413" fontFamily="Plus Jakarta Sans, sans-serif">[Menu]</text>

                <rect x="602" y="70" width="190" height="66" fill="#E9E5DD" stroke="#BDB8AE" strokeWidth="0.8" />
                <text x="612" y="96" fontSize="10" fontWeight="600" fill="#141413" fontFamily="Cormorant Garamond, serif">All-Day Dining,</text>
                <text x="612" y="109" fontSize="10" fontWeight="600" fill="#141413" fontFamily="Cormorant Garamond, serif">Coimbatore.</text>
                <rect x="612" y="116" width="66" height="12" fill="#1E3A2F" rx="1" />

                <rect x="602" y="142" width="190" height="36" fill="#F9F8F6" stroke="#D5D0C7" strokeWidth="0.8" />
                <text x="612" y="163" fontSize="7.5" fill="#2B2A28" fontFamily="Plus Jakarta Sans, sans-serif">2x2 Essential Details Grid</text>

                <rect x="602" y="184" width="190" height="44" fill="#FFFFFF" stroke="#D5D0C7" strokeWidth="0.8" />
                <text x="612" y="209" fontSize="7.5" fill="#2B2A28" fontFamily="Plus Jakarta Sans, sans-serif">Stacked About & Photo</text>

                <rect x="602" y="234" width="190" height="50" fill="#F1EFEA" stroke="#D5D0C7" strokeWidth="0.8" />
                <text x="612" y="255" fontSize="7.5" fontWeight="600" fill="#141413" fontFamily="Plus Jakarta Sans, sans-serif">Segmented Menu Tabs</text>
                <text x="612" y="270" fontSize="7" fill="#6B6965" fontFamily="Plus Jakarta Sans, sans-serif">Single-Column Dish Ledger</text>

                <rect x="602" y="290" width="190" height="36" fill="#141413" />
                <text x="612" y="311" fontSize="7.5" fill="#F9F8F6" fontFamily="Plus Jakarta Sans, sans-serif">Sunday Brunch Spotlight</text>

                <rect x="602" y="332" width="190" height="46" fill="#FFFFFF" stroke="#1E3A2F" strokeWidth="0.8" />
                <text x="612" y="352" fontSize="7.5" fontWeight="600" fill="#1E3A2F" fontFamily="Plus Jakarta Sans, sans-serif">Single-Column Booking Form</text>
                <text x="612" y="366" fontSize="7" fill="#6B6965" fontFamily="Plus Jakarta Sans, sans-serif">≥44px Touch Targets</text>

                <rect x="602" y="384" width="190" height="22" fill="#141413" />
                <text x="612" y="398" fontSize="7" fill="#C8C4BC" fontFamily="Plus Jakarta Sans, sans-serif">Footer + Submission PDF</text>
              </svg>
            </div>
          </section>

          {/* 04. Visual Showcase Gallery (Attached Images) */}
          <section className="py-8 border-t border-[#E6E3DD] print-avoid-break">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9A7B4F] mb-2">
              04. Visual Implementation Plates
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#141413] mb-5">
              Curated Photography & Editorial Direction
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {GALLERY_PHOTOS.slice(1).map((photo, idx) => (
                <figure key={photo.id} className="print-avoid-break">
                  <div className="aspect-[4/3] overflow-hidden rounded-sm border border-[#E6E3DD] bg-[#F1EFEA]">
                    <ResilientImage
                      src={photo.src}
                      alt={photo.alt}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2">
                    <span className="text-xs font-semibold text-[#141413] block">
                      Plate 0{idx + 2}. {photo.title}
                    </span>
                    <span className="text-[11px] text-[#6B6965]">{photo.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* 05. Technology Stack & GitHub Pages Hosting */}
          <section className="py-8 border-t border-[#E6E3DD] print-avoid-break">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9A7B4F] mb-2">
              05. Engineering Stack & GitHub Pages Hosting
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#141413] mb-4">
              Tools Chosen & Deployment Architecture
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-[#2B2A28] leading-relaxed">
              <div>
                <h3 className="font-sans text-sm font-semibold text-[#141413] mb-2">
                  Frontend Technology Stack
                </h3>
                <ul className="space-y-1.5 list-disc pl-4">
                  <li><strong>React 19 + TypeScript:</strong> Modular component structure with strict compile-time safety across menu tabs, lightbox viewer, and validated booking flows.</li>
                  <li><strong>Tailwind CSS v4:</strong> Utility-first design tokens implementing the exact alabaster/charcoal/cypress color discipline and responsive breakpoints.</li>
                  <li><strong>Vite Production Bundler:</strong> Configured with relative asset base path (<code>base: './'</code>) so static JS, CSS, and images resolve cleanly on GitHub Pages repository subpaths.</li>
                  <li><strong>Motion + Reduced Motion Support:</strong> Compositor-only transitions (transform & opacity) respecting OS accessibility preferences.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-sans text-sm font-semibold text-[#141413] mb-2">
                  GitHub Pages Deployment Checklist
                </h3>
                <ol className="space-y-1.5 list-decimal pl-4">
                  <li>Push source code including <code>.github/workflows/deploy.yml</code> to the <code>main</code> branch of the GitHub repository.</li>
                  <li>In GitHub Repository Settings → Pages, set Source to <strong>GitHub Actions</strong>.</li>
                  <li>The automated workflow runs <code>npm install --legacy-peer-deps</code> and <code>npm run build</code>, publishing the compiled <code>dist/</code> folder publicly.</li>
                  <li>Verify live HTTPS access, responsive mobile menu behavior, and table booking validation before final PDF export.</li>
                </ol>
              </div>
            </div>
          </section>

          {/* Document Footer */}
          <footer className="mt-8 pt-6 border-t border-[#141413] flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#6B6965]">
            <span>
              {BUSINESS_INFO.name} · {BUSINESS_INFO.hotel} · {BUSINESS_INFO.shortLocation}
            </span>
            <span className="tabular-nums">
              Submitted by {meta.studentName} ({meta.rollNo}) · {targetFileName}.pdf
            </span>
          </footer>
        </article>
      </main>
    </div>
  );
}
