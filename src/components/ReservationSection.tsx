import { useEffect, useState, FormEvent } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/ocafeData';

interface ReservationSectionProps {
  selectedMealPeriod: string;
}

interface BookingFormState {
  guestName: string;
  phone: string;
  email: string;
  date: string;
  mealPeriod: string;
  guests: string;
  seating: string;
  notes: string;
}

interface BookingReceipt extends BookingFormState {
  referenceId: string;
  submittedAt: string;
}

const MEAL_OPTIONS = [
  'Breakfast (7:00 AM – 10:30 AM)',
  'Lunch Buffet (12:30 PM – 3:00 PM)',
  'Dinner Buffet (7:00 PM – 10:30 PM)',
  'Sunday Brunch (12:30 PM – 3:30 PM)',
  'À La Carte Dining',
];

const SEATING_OPTIONS = [
  'Main Sunlit Dining Hall',
  'Window-Side Table',
  'Upholstered Family Banquette',
  'Quiet Business Table',
];

function getTomorrowIsoDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

export function ReservationSection({ selectedMealPeriod }: ReservationSectionProps) {
  const [formState, setFormState] = useState<BookingFormState>({
    guestName: '',
    phone: '',
    email: '',
    date: getTomorrowIsoDate(),
    mealPeriod: selectedMealPeriod || MEAL_OPTIONS[2],
    guests: '4 Guests',
    seating: SEATING_OPTIONS[0],
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  useEffect(() => {
    if (selectedMealPeriod) {
      setFormState((prev) => ({ ...prev, mealPeriod: selectedMealPeriod }));
      setReceipt(null);
    }
  }, [selectedMealPeriod]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};
    if (formState.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter the guest name for the reservation.';
    }
    const cleanPhone = formState.phone.replace(/[\s\-()+]/g, '');
    if (cleanPhone.length < 10 || !/^\d+$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit mobile or landline number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      nextErrors.email = 'Enter a valid email address for confirmation.';
    }
    if (!formState.date) {
      nextErrors.date = 'Select your preferred dining date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setReceipt({
      ...formState,
      referenceId: `OCB-${new Date().getFullYear()}-${randomCode}`,
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  };

  const handleCopySummary = () => {
    if (!receipt) return;
    const summaryText = [
      `O Café — O by Tamara, Coimbatore | Table Request ${receipt.referenceId}`,
      `Guest: ${receipt.guestName} (${receipt.phone})`,
      `Date: ${receipt.date} · ${receipt.mealPeriod}`,
      `Party: ${receipt.guests} · ${receipt.seating}`,
      receipt.notes ? `Notes: ${receipt.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    navigator.clipboard?.writeText(summaryText).then(() => {
      setCopiedReceipt(true);
      setTimeout(() => setCopiedReceipt(false), 2200);
    });
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-[#F1EFEA] border-t border-[#E6E3DD] scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Verified Coimbatore Hospitality Desk & Location Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.12em] text-[#9A7B4F] mb-3">
              Visit & Reserve
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#141413] leading-[1.12] mb-5">
              Book a table on Kamarajar Road.
            </h2>
            <p className="text-[15px] text-[#2B2A28] leading-[1.68] mb-10">
              Planning a weekday work lunch, a family birthday dinner, or Sunday Brunch? Send a quick booking request here or call our dining desk directly.
            </p>

            <div className="divide-y divide-[#DDD9D0] border-t border-b border-[#DDD9D0] text-sm">
              <div className="py-5">
                <p className="text-xs text-[#6B6965] mb-1.5">Address</p>
                <address className="not-italic text-[#141413] leading-relaxed">
                  {BUSINESS_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A2F] mt-2.5 hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="py-5">
                <p className="text-xs text-[#6B6965] mb-1.5">Dining Hours</p>
                <p className="text-[#141413] tabular-nums">
                  All-Day Dining: {BUSINESS_INFO.allDayHours} (Daily)
                </p>
                <p className="text-[#4A4844] tabular-nums mt-1">
                  Sunday Brunch: {BUSINESS_INFO.sundayBrunchHours} (Sundays)
                </p>
              </div>

              <div className="py-5">
                <p className="text-xs text-[#6B6965] mb-1.5">Direct Desk & Reservations</p>
                <div className="space-y-1 tabular-nums">
                  <p>
                    <a
                      href={`tel:${BUSINESS_INFO.phonePrimary.replace(/\s/g, '')}`}
                      className="text-[#141413] font-medium hover:text-[#1E3A2F]"
                    >
                      {BUSINESS_INFO.phonePrimary}
                    </a>{' '}
                    <span className="text-xs text-[#6B6965]">· Hotel Desk</span>
                  </p>
                  <p>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneReservations.replace(/\s/g, '')}`}
                      className="text-[#141413] hover:text-[#1E3A2F]"
                    >
                      {BUSINESS_INFO.phoneReservations}
                    </a>{' '}
                    <span className="text-xs text-[#6B6965]">· Reservations</span>
                  </p>
                  <p className="text-xs text-[#6B6965] pt-0.5">
                    Toll-Free: {BUSINESS_INFO.phoneTollFree}
                  </p>
                </div>
              </div>

              <div className="py-5">
                <p className="text-xs text-[#6B6965] mb-1.5">Email</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <a
                    href={`mailto:${BUSINESS_INFO.emailPrimary}`}
                    className="text-[#141413] hover:text-[#1E3A2F] underline underline-offset-4 decoration-[#C8C4BC]"
                  >
                    {BUSINESS_INFO.emailPrimary}
                  </a>
                  <a
                    href={`mailto:${BUSINESS_INFO.emailFrontOffice}`}
                    className="text-[#4A4844] hover:text-[#1E3A2F]"
                  >
                    {BUSINESS_INFO.emailFrontOffice}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Table Reservation Form or Confirmation Receipt */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E6E3DD] rounded-sm p-6 sm:p-10">
            {receipt ? (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-[#1E3A2F] text-[#F9F8F6]">
                    <Check className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#6B6965] tabular-nums">
                      Request Logged · Reference {receipt.referenceId}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#141413]">
                      Table reservation request received
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-[#4A4844] leading-relaxed mb-6">
                  Thank you, {receipt.guestName}. Our dining host at O Café, O by Tamara Coimbatore will confirm your table assignment via phone or email shortly. For immediate same-hour seating, please call {BUSINESS_INFO.phonePrimary}.
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 py-6 border-y border-[#E6E3DD] text-sm">
                  <div>
                    <dt className="text-xs text-[#6B6965]">Date & Dining Window</dt>
                    <dd className="text-[#141413] font-medium tabular-nums mt-0.5">
                      {receipt.date} · {receipt.mealPeriod}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B6965]">Party Size & Seating</dt>
                    <dd className="text-[#141413] font-medium mt-0.5">
                      {receipt.guests} · {receipt.seating}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B6965]">Contact Phone</dt>
                    <dd className="text-[#141413] tabular-nums mt-0.5">{receipt.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B6965]">Confirmation Email</dt>
                    <dd className="text-[#141413] mt-0.5">{receipt.email}</dd>
                  </div>
                  {receipt.notes && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#6B6965]">Dietary & Occasion Notes</dt>
                      <dd className="text-[#2B2A28] mt-0.5">{receipt.notes}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#1E3A2F] text-[#F9F8F6] rounded-sm hover:bg-[#162B23] transition-colors cursor-pointer"
                  >
                    {copiedReceipt ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedReceipt ? 'Summary Copied' : 'Copy Booking Summary'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="px-4 py-2.5 text-sm font-medium text-[#2B2A28] border border-[#D8D4CB] rounded-sm hover:bg-[#F9F8F6] transition-colors cursor-pointer"
                  >
                    Modify or Book Another Table
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-8">
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#141413]">
                    Request a Table
                  </h3>
                  <p className="text-sm text-[#6B6965] mt-1">
                    Complete your preferences below. Groups of 10 or more receive dedicated banquette setup.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="guestName"
                      className="block text-xs font-medium text-[#2B2A28] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="guestName"
                      type="text"
                      value={formState.guestName}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, guestName: e.target.value }))
                      }
                      placeholder="Ananya Krishnan"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F6] border border-[#DCD8CF] rounded-sm text-[#141413] placeholder:text-[#8E8B85] focus:border-[#1E3A2F] focus:bg-[#FFFFFF] transition-colors"
                    />
                    {errors.guestName && (
                      <p className="text-xs text-[#9E2A2B] mt-1">{errors.guestName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-medium text-[#2B2A28] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="+91 98422 00000"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F6] border border-[#DCD8CF] rounded-sm text-[#141413] placeholder:text-[#8E8B85] tabular-nums focus:border-[#1E3A2F] focus:bg-[#FFFFFF] transition-colors"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#9E2A2B] mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-[#2B2A28] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F6] border border-[#DCD8CF] rounded-sm text-[#141413] placeholder:text-[#8E8B85] focus:border-[#1E3A2F] focus:bg-[#FFFFFF] transition-colors"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#9E2A2B] mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="date"
                      className="block text-xs font-medium text-[#2B2A28] mb-1.5"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="date"
                      type="date"
                      value={formState.date}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, date: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F6] border border-[#DCD8CF] rounded-sm text-[#141413] tabular-nums focus:border-[#1E3A2F] focus:bg-[#FFFFFF] transition-colors"
                    />
                    {errors.date && (
                      <p className="text-xs text-[#9E2A2B] mt-1">{errors.date}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="mealPeriod"
                      className="block text-xs font-medium text-[#2B2A28] mb-1.5"
                    >
                      Dining Experience
                    </label>
                    <select
                      id="mealPeriod"
                      value={formState.mealPeriod}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, mealPeriod: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F6] border border-[#DCD8CF] rounded-sm text-[#141413] focus:border-[#1E3A2F] focus:bg-[#FFFFFF] transition-colors"
                    >
                      {MEAL_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="guests"
                      className="block text-xs font-medium text-[#2B2A28] mb-1.5"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="guests"
                      value={formState.guests}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, guests: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F6] border border-[#DCD8CF] rounded-sm text-[#141413] focus:border-[#1E3A2F] focus:bg-[#FFFFFF] transition-colors"
                    >
                      {[
                        '2 Guests',
                        '3 Guests',
                        '4 Guests',
                        '6 Guests',
                        '8 Guests',
                        '10+ Guests (Group Table)',
                      ].map((count) => (
                        <option key={count} value={count}>
                          {count}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="seating"
                      className="block text-xs font-medium text-[#2B2A28] mb-1.5"
                    >
                      Seating Preference
                    </label>
                    <select
                      id="seating"
                      value={formState.seating}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, seating: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F6] border border-[#DCD8CF] rounded-sm text-[#141413] focus:border-[#1E3A2F] focus:bg-[#FFFFFF] transition-colors"
                    >
                      {SEATING_OPTIONS.map((seating) => (
                        <option key={seating} value={seating}>
                          {seating}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="notes"
                      className="block text-xs font-medium text-[#2B2A28] mb-1.5"
                    >
                      Dietary Requirements or Occasion Notes (Optional)
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={formState.notes}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      placeholder="Jain / vegetarian preferences, high chair needed, anniversary cake request..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F6] border border-[#DCD8CF] rounded-sm text-[#141413] placeholder:text-[#8E8B85] focus:border-[#1E3A2F] focus:bg-[#FFFFFF] transition-colors resize-y"
                    />
                  </div>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#6B6965]">
                    No advance deposit required for standard reservations.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#1E3A2F] text-[#F9F8F6] text-sm font-medium rounded-sm hover:bg-[#162B23] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Confirm Table Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
