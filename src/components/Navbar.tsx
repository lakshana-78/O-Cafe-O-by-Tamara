import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onReserveClick: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Dining', href: '#dining' },
  { label: 'Sunday Brunch', href: '#brunch' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onReserveClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] no-print ${
        isScrolled || mobileMenuOpen
          ? 'bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#E6E3DD] text-[#141413]'
          : 'bg-transparent text-[#F9F8F6]'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element clean wordmark (no invented logo, no attached badges) */}
        <a
          href="#top"
          className="font-serif text-2xl md:text-[28px] font-medium tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          O Café
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link-underline whitespace-nowrap shrink-0 py-1 transition-opacity duration-200 hover:opacity-80"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onReserveClick}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              isScrolled || mobileMenuOpen
                ? 'bg-[#1E3A2F] text-[#F9F8F6] hover:bg-[#162B23]'
                : 'bg-[#F9F8F6] text-[#141413] hover:bg-[#EAE6DE]'
            }`}
          >
            Reserve a Table
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm cursor-pointer focus-visible:outline-2"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F9F8F6] text-[#141413] border-t border-[#E6E3DD] px-6 py-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-3 text-base font-medium border-b border-[#E6E3DD]/70 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onReserveClick();
              }}
              className="mt-4 w-full py-3.5 px-5 bg-[#1E3A2F] text-[#F9F8F6] text-sm font-medium rounded-sm text-center cursor-pointer"
            >
              Reserve a Table
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
