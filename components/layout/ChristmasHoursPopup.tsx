
"use client";

import { useEffect, useRef, useState } from "react";

const christmasHours = [
  { day: "Keskiviikko 23.12.", hours: "10.30–14.30", open: true },
  { day: "Torstai 24.12.", hours: "Suljettu", open: false },
  { day: "Perjantai 25.12.", hours: "Suljettu", open: false },
  { day: "Lauantai 26.12.", hours: "Suljettu", open: false },
  { day: "Sunnuntai 27.12.", hours: "11.00–21.00", open: true },
];

const STORAGE_KEY = "villa-brunni-christmas-popup-shown";

export default function ChristmasHoursPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Helsinki",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    // Temporary testing: December 22–27, 2026.
    if (today < "2026-12-22" || today > "2026-12-27") {
      return;
    }

    // Display once per browser session.
    if (sessionStorage.getItem(STORAGE_KEY)) {
      return;
    }

    sessionStorage.setItem(STORAGE_KEY, "true");
    setIsOpen(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={() => setIsOpen(false)}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="christmas-title"
        className="relative w-full max-w-md overflow-hidden rounded-2xl bg-[#f5f1e8] shadow-2xl animate-in fade-in zoom-in-95 duration-300"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="relative overflow-hidden bg-[#303b25] px-6 py-8 text-center text-white">
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close Christmas opening hours"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-2xl text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            ×
          </button>

          <div className="mb-3 text-3xl" aria-hidden="true">
            🎄
          </div>

          <h2
            id="christmas-title"
            className="font-serif text-3xl font-medium tracking-wide"
          >
            Hyvää joulua!
          </h2>

          <p className="mt-2 text-sm text-[#e4d7b8]">
            Christmas Opening Hours
          </p>

          <p className="mt-1 text-xs tracking-widest text-white/70">
            23.–27.12.2026
          </p>

          <div className="mx-auto mt-5 h-px w-16 bg-[#c5a66d]" />
        </div>

        {/* Opening hours */}
        <div className="px-6 py-6 sm:px-8">
          <h3 className="mb-5 text-center font-serif text-xl text-[#303b25]">
            Joulun aukioloajat
          </h3>

          <div className="space-y-4">
            {christmasHours.map((item) => (
              <div
                key={item.day}
                className="flex items-center justify-between gap-3 border-b border-[#dedfce] pb-3 last:border-0"
              >
                <span className="text-sm font-medium text-[#303b25]">
                  {item.day}
                </span>

                <span
                  className={`shrink-0 text-sm font-semibold ${
                    item.open ? "text-[#59683b]" : "text-red-700"
                  }`}
                >
                  {item.hours}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-center font-serif text-base text-[#59683b]">
            Hyvää joulua ja tervetuloa! ❤️
          </p>

          <button
            onClick={() => setIsOpen(false)}
            className="mt-6 w-full rounded-lg bg-[#59683b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#303b25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59683b]"
          >
            Sulje / Close
          </button>
        </div>
      </div>
    </div>
  );
}
