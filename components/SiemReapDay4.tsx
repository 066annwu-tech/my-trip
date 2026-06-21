"use client";

import Image from "next/image";

export default function SiemReapDay4() {
  const handleClick = () => {
    document
      .getElementById("angkor-day5")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="siemreap-day4"
      className="relative max-w-[600px] mx-auto"
    >
      <Image
        src="/images/siemreap/day4.png"
        alt="Siem Reap Day4"
        width={1170}
        height={2532}
        className="w-full h-auto"
        unoptimized
      />

      {/* Back to Journey */}
      <button
        onClick={() =>
          document
            .getElementById("journey")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="
          absolute
          bottom-[3.4%]
          left-[8%]
          w-[70px]
          h-[42px]
          bg-white/90
          rounded-full
          shadow-lg
          flex
          items-center
          justify-center
          text-[#bc8d74]
          text-[20px]
          cursor-pointer
          z-50
          hover:scale-105
          transition
        "
      >
        ←
      </button>

      {/* ANGKOR */}
      <button
        onClick={handleClick}
        className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-[3.4%]
          w-[190px]
          h-[42px]
          bg-white/90
          rounded-full
          shadow-lg
          flex
          items-center
          justify-center
          text-[13px]
          tracking-[3px]
          text-[#bc8d74]
          font-medium
          whitespace-nowrap
          cursor-pointer
          z-50
          hover:scale-105
          transition
        "
      >
        🛕 ANGKOR →
      </button>

      {/* ===== Google Map 感應區 ===== */}

      {/* 1. Kulen Elephant Forest */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Kulen+Elephant+Forest+Siem+Reap+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[43.5%]
          left-[29%]
          w-[40px]
          h-[40px]
          rounded-full
          bg-transparent
          hover:bg-black/5
          cursor-pointer
          z-[99999]
        "
      >
        <span className="sr-only">Kulen Elephant Forest</span>
      </button>

      {/* 2. Serenity Spa */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Serenity+Spa+Siem+Reap+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[51%]
          left-[29%]
          w-[40px]
          h-[40px]
          rounded-full
          bg-transparent
          hover:bg-black/5
          cursor-pointer
          z-[99999]
        "
      >
        <span className="sr-only">Serenity Spa</span>
      </button>

      {/* 3. Maybe Later Mexican Bar & Grill */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Maybe+Later+Mexican+Bar+and+Grill+Siem+Reap+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[61%]
          left-[28%]
          w-[40px]
          h-[40px]
          rounded-full
          bg-transparent
          hover:bg-black/5
          cursor-pointer
          z-[99999]
        "
      >
        <span className="sr-only">
          Maybe Later Mexican Bar & Grill
        </span>
      </button>
    </section>
  );
}