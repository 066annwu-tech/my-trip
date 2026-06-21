"use client";

import Image from "next/image";

export default function PhnomPenhDay6() {
  const handleClick = () => {
    document
      .getElementById("phnompenh-day7")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="phnompenh-day6"
      className="relative max-w-[600px] mx-auto"
    >
      <Image
        src="/images/phnompenh/day6.png"
        alt="Phnom Penh Day6"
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
          bottom-[3.7%]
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

      {/* NEXT DAY */}
      <button
        onClick={handleClick}
        className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-[3.7%]
          w-[180px]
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
        🌃 DAY 7 →
      </button>

      {/* ===== Google Map 感應區 ===== */}

      {/* 1. Wat Ounalom */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Wat+Ounalom+Phnom+Penh+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[42%]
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
        <span className="sr-only">Wat Ounalom</span>
      </button>

      {/* 2. Russian Market */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Russian+Market+Phnom+Penh+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[59%]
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
        <span className="sr-only">Russian Market</span>
      </button>

      {/* 3. Home Kitchen */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Home+Kitchen+Phnom+Penh+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[68%]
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
        <span className="sr-only">Home Kitchen</span>
      </button>

      {/* 4. ZANDO The Concept Store (BKK1) */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=ZANDO+The+Concept+Store+BKK1+Phnom+Penh+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[76.5%]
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
        <span className="sr-only">
          ZANDO The Concept Store (BKK1)
        </span>
      </button>
    </section>
  );
}