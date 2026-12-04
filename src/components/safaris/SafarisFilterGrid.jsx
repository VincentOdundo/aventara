"use client";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Calendar, Filter, X, Search } from "lucide-react";
import { SeasonBadge } from "../ui/SeasonPrice";
import { Photo } from "../ui/Photo";

export function SafarisFilterGrid({ baseSafaris, initialSeason, initialQuery = "" }) {
  const season = initialSeason;
  const [daysFilter, setDaysFilter] = useState("all");
  const [budgetFilter, setBudgetFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  useEffect(() => {
    // ?q= is the WebSite SearchAction target (layout.jsx). Crawlers sometimes
    // fetch the raw template "{search_term_string}": treat that as no query.
    const q = new URLSearchParams(window.location.search).get("q");
    if (q && !/[{}]/.test(q)) setSearchQuery(q.slice(0, 80));
  }, []);

  const filteredSafaris = useMemo(() => {
    let result = [...baseSafaris];
    if (daysFilter !== "all") {
      const [min, max] = daysFilter.split("-").map(Number);
      result = result.filter((s) => s.days >= min && s.days <= (max || 99));
    }
    if (budgetFilter !== "all") {
      const [min, max] = budgetFilter.split("-").map(Number);
      result = result.filter((s) => {
        const p = s.price[season];
        return p >= min && p <= (max || 99999);
      });
    }
    if (searchQuery.trim()) {
      const term = searchQuery.trim().toLowerCase();
      result = result.filter((s) => {
        const haystack = [s.title, s.subtitle, ...(s.destinations || [])]
          .join(" ")
          .toLowerCase();
        return haystack.includes(term);
      });
    }
    return result;
  }, [baseSafaris, daysFilter, budgetFilter, season, searchQuery]);

  const hasFilters =
    daysFilter !== "all" || budgetFilter !== "all" || searchQuery.trim() !== "";

  return (
    <>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
        <div className="flex items-center gap-3">
          <SeasonBadge />
          <span className="text-sm font-body text-safari-brown/80">
            {filteredSafaris.length} package
            {filteredSafaris.length !== 1 ? "s" : ""} available
          </span>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-safari-brown/70"
            />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search package or destination"
              aria-label="Search safaris by package or destination"
              type="search"
              className="bg-transparent text-midnight-black rounded-full px-4 py-2.5 text-sm font-medium border border-[var(--line)] hover:border-midnight-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sunset-orange transition-colors placeholder:text-safari-brown/50 pl-9 w-64 max-w-[80vw]"
            />
          </div>
          <div className="flex items-center gap-2">
            <select
              value={daysFilter}
              aria-label="Filter by trip length"
              onChange={(e) => setDaysFilter(e.target.value)}
              className="bg-transparent text-midnight-black rounded-full px-4 py-2.5 text-sm font-medium border border-[var(--line)] hover:border-midnight-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sunset-orange transition-colors"
            >
              <option value="all">All Durations</option>
              <option value="0-2">0-2 Days</option>
              <option value="3-5">3–5 Days</option>
              <option value="6-8">6–8 Days</option>
              <option value="9-14">9–14 Days</option>
            </select>
          </div>
          <select
            value={budgetFilter}
            aria-label="Filter by budget per person"
            onChange={(e) => setBudgetFilter(e.target.value)}
            className="bg-transparent text-midnight-black rounded-full px-4 py-2.5 text-sm font-medium border border-[var(--line)] hover:border-midnight-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sunset-orange transition-colors"
          >
            <option value="all">All Budgets</option>
            <option value="0-800">Under $800</option>
            <option value="800-1500">$800 – $1,500</option>
            <option value="1500-3000">$1,500 – $3,000</option>
            <option value="3000-99999">$3,000+</option>
          </select>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setDaysFilter("all");
                setBudgetFilter("all");
                setSearchQuery("");
              }}
              className="text-sm font-medium flex items-center gap-1 text-sunset-orange hover:underline underline-offset-4 px-2 py-2"
            >
              <X size={14} /> Clear
            </button>
          )}
        </div>
      </div>

      {filteredSafaris.length === 0 ? (
        <div className="text-center py-24 border-y border-[var(--line)]">
          <p className="text-safari-brown font-body text-lg">
            No safaris match your filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setDaysFilter("all");
              setBudgetFilter("all");
              setSearchQuery("");
            }}
            className="mt-6 btn-destinations px-6 py-3 text-sm"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
          {filteredSafaris.map((safari, i) => (
            <li key={safari.id} className={i % 3 === 1 ? "lg:mt-20" : ""}>
              <Link href={`/safari/${safari.slug}`} className="hz-dest group block" id={`pkg-${safari.slug}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-safari-brown">
                  <Photo src={safari.image} fill sizes="(max-width: 768px) 92vw, 33vw" className="hz-dest__img w-full h-full" />
                  <span className="absolute left-4 top-4 bg-midnight-black/70 backdrop-blur-sm text-sand-cream hz-eyebrow px-3 py-1.5 rounded-sm">
                    {safari.days === 0.5 ? "Half day" : `${safari.days} days`} · {safari.country === "combined" ? "KE & TZ" : safari.country === "nairobi" ? "Nairobi" : safari.country[0].toUpperCase() + safari.country.slice(1)}
                  </span>
                </div>
                <div className="mt-4 border-t border-[var(--line)] pt-4 grid grid-cols-[1fr_auto] gap-x-6 items-start">
                  <div className="min-w-0">
                    <p className="hz-eyebrow text-sunset-orange truncate">{safari.destinations.slice(0, 3).join(" · ")}</p>
                    <h2 className="hz-display text-2xl md:text-[1.75rem] mt-2 group-hover:text-sunset-orange transition-colors">{safari.title}</h2>
                    <p className="text-sm text-safari-brown/75 mt-2 line-clamp-2">{safari.subtitle}</p>
                  </div>
                  <div className="text-right">
                    <span className="block hz-eyebrow text-safari-brown/60">From</span>
                    <span className="hz-num text-xl font-semibold text-sunset-orange">${safari.price[season].toLocaleString()}</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
