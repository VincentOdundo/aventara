"use client";
import { useState } from "react";
import { Mail } from "lucide-react";
import { SEASONS } from "../../data/safaris";
import { SeasonBadge, PriceDisplay } from "../ui/SeasonPrice";
import { WhatsAppBookButton } from "../ui/WhatsAppCTA";

/**
 * The booking "ticket": the one dusk-dark object in the cream reading column.
 * Season + traveller count drive the quote; the WhatsApp message carries both.
 */
export function SafariBookingCard({ safari, initialSeason }) {
  const [selectedSeason, setSelectedSeason] = useState(initialSeason);
  const seasonLabel = SEASONS[selectedSeason].label;
  const [guests, setGuests] = useState(2);

  const isSingle = guests === 1 && Boolean(safari.singlePrice);
  const price = isSingle ? safari.singlePrice[selectedSeason] : safari.price[selectedSeason];
  const totalPrice = price * guests;
  const label = "hz-eyebrow text-sand-cream/55 block mb-3";

  return (
    <div
      id="booking"
      className="sticky under-header-tabs bg-midnight-black text-sand-cream rounded-md overflow-hidden scroll-mt-[120px] lg:scroll-mt-[136px] hz-grain"
    >
      <div className="relative z-[2] p-7 md:p-8">
        <div className="flex items-center justify-between gap-3 mb-5">
          <span className="hz-eyebrow text-sand-cream/55">Your quote</span>
          <SeasonBadge />
        </div>
        <PriceDisplay safari={safari} season={selectedSeason} guests={guests} tone="dark" className="mb-7" />

        <fieldset className="mb-6">
          <legend className={label}>Travel season</legend>
          <div className="grid grid-cols-2 border border-sand-cream/15 rounded-md overflow-hidden">
            {["low", "high"].map((sKey) => (
              <button
                key={sKey}
                type="button"
                aria-pressed={selectedSeason === sKey}
                onClick={() => setSelectedSeason(sKey)}
                className={`px-3.5 py-3 text-left text-xs transition-colors duration-300 ${
                  selectedSeason === sKey ? "bg-sunrise-yellow text-midnight-black" : "text-sand-cream/80 hover:bg-sand-cream/5"
                }`}
              >
                <span className="block font-semibold text-sm">{SEASONS[sKey].label}</span>
                <span className="block text-[11px] opacity-75 mt-0.5">{SEASONS[sKey].dates}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mb-6">
          <span className={label} id="guests-label">Travellers</span>
          <div className="flex items-center justify-between border-y border-sand-cream/15 py-3" role="group" aria-labelledby="guests-label">
            <button
              type="button"
              aria-label="One fewer traveller"
              onClick={() => setGuests(Math.max(1, guests - 1))}
              className="w-10 h-10 rounded-full border border-sand-cream/25 flex items-center justify-center text-lg hover:bg-sand-cream hover:text-midnight-black transition-colors"
            >
              −
            </button>
            <span className="hz-display hz-num text-4xl" aria-live="polite">{guests}</span>
            <button
              type="button"
              aria-label="One more traveller"
              onClick={() => setGuests(Math.min(20, guests + 1))}
              className="w-10 h-10 rounded-full border border-sand-cream/25 flex items-center justify-center text-lg hover:bg-sand-cream hover:text-midnight-black transition-colors"
            >
              +
            </button>
          </div>
          {safari.singlePrice && (
            <p className="text-[11px] text-sand-cream/55 mt-2">
              {isSingle ? "Single-room rate for 1 traveller" : "Sharing rate for 2+ travellers"}
            </p>
          )}
        </div>

        <dl className="mb-7 text-sm">
          <div className="flex justify-between py-1.5 text-sand-cream/70">
            <dt>${price.toLocaleString()} × {guests} {guests > 1 ? "people" : "person"}</dt>
            <dd className="hz-num">${totalPrice.toLocaleString()}</dd>
          </div>
          <div className="flex justify-between items-baseline pt-3 mt-1.5 border-t border-sand-cream/15">
            <dt className="font-semibold">Total</dt>
            <dd className="hz-display hz-num text-3xl text-sunrise-yellow">${totalPrice.toLocaleString()}</dd>
          </div>
        </dl>

        <WhatsAppBookButton safari={safari} season={seasonLabel} price={price} guests={guests} size="md" className="w-full" />
        <a
          href={`mailto:cimabravaadventures@gmail.com?subject=${encodeURIComponent(`Safari Inquiry: ${safari.title} (${seasonLabel})`)}`}
          className="btn-plan mt-3 w-full py-3 px-6 text-sm text-sand-cream"
        >
          <Mail size={16} />
          Enquire by email
        </a>

        <p className="text-xs text-sand-cream/55 text-center mt-5 leading-relaxed">
          Children under 4 travel free · Free cancellation up to 30 days before departure
        </p>

        <div className="mt-7 pt-5 border-t border-sand-cream/15 grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="hz-eyebrow text-sand-cream/50 mb-1">Duration</p>
            <p>{safari.days === 0.5 ? "Half day" : `${safari.days} days / ${safari.days - 1} nights`}</p>
          </div>
          <div>
            <p className="hz-eyebrow text-sand-cream/50 mb-1">Parks</p>
            <p>{[...new Set(safari.destinations)].join(", ")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
