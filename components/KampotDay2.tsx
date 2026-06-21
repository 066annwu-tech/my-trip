"use client";

import Image from "next/image";

export default function KampotDay2() {
  return (
    <section
      id="kampot-day2"
      className="relative max-w-[600px] mx-auto"
    >
      <Image
        src="/images/kampot/day2.png"
        alt="Kampot Day2"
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
          bottom-[2%]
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
          hover:scale-105
          transition
          z-50
        "
      >
        ←
      </button>

      {/* DAY 3 */}
      <button
        onClick={() =>
          document
            .getElementById("siemreap-day3")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-[2%]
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
          hover:scale-105
          transition
          z-50
        "
      >
        ☀ DAY 3 →
      </button>

      {/* 1. SUP Asia */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=SUP+Asia+Kampot+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[42.5%]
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
        <span className="sr-only">SUP Asia</span>
      </button>

      {/* 2. Aroma House */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Aroma+House+Kampot+Cambodia",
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
        <span className="sr-only">Aroma House</span>
      </button>

      {/* 3. Bali Massage Kampot */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Bali+Massage+Kampot+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[72.4%]
          left-[30%]
          w-[40px]
          h-[40px]
          rounded-full
          bg-transparent
          hover:bg-black/5
          cursor-pointer
          z-[99999]
        "
      >
        <span className="sr-only">Bali Massage Kampot</span>
      </button>

      {/* 4. Kampot Pie and Ice Cream Palace */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=Kampot+Pie+and+Ice+Cream+Palace",
            "_blank"
          )
        }
        className="
          absolute
          top-[72.4%]
          left-[36.2%]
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
          Kampot Pie and Ice Cream Palace
        </span>
      </button>

      {/* 5. SABAY BEACH */}
      <button
        onClick={() =>
          window.open(
            "https://www.google.com/maps/search/?api=1&query=SABAY+BEACH+Kampot+Cambodia",
            "_blank"
          )
        }
        className="
          absolute
          top-[80%]
          left-[30%]
          w-[40px]
          h-[40px]
          rounded-full
          bg-transparent
          hover:bg-black/5
          cursor-pointer
          z-[99999]
        "
      >
        <span className="sr-only">SABAY BEACH</span>
      </button>
    </section>
  );
}